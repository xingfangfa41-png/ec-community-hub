import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { communities } from "@db/schema";
import { eq, asc } from "drizzle-orm";

// QQ群信息API响应类型
interface QQGroupInfo {
  group_id: string;
  group_name: string;
  avatar_url: string;
  description: string;
  tag: string;
  join_url: string;
  join_qrcode: string;
  pc_join_url: string;
  last_updated: string;
  member_count: number;
  max_member_count: number;
}

// 调用uapis.cn获取QQ群实时信息
async function fetchGroupInfo(groupId: string): Promise<QQGroupInfo | null> {
  try {
    const response = await fetch(
      `https://uapis.cn/api/v1/social/qq/groupinfo?group_id=${groupId}`,
      { headers: { "User-Agent": "Mozilla/5.0" } }
    );
    if (!response.ok) return null;
    return (await response.json()) as QQGroupInfo;
  } catch {
    return null;
  }
}

export const communityRouter = createRouter({
  // 获取社群列表（管理员）
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(communities).orderBy(asc(communities.sortOrder));
  }),

  // 获取社群列表 + 实时QQ群信息
  listWithInfo: publicQuery.query(async () => {
    const db = getDb();
    const list = await db
      .select()
      .from(communities)
      .orderBy(asc(communities.sortOrder));

    // 并行获取所有群的实时信息
    const enriched = await Promise.all(
      list.map(async (item) => {
        const info = await fetchGroupInfo(item.groupId);
        return {
          ...item,
          realTimeInfo: info,
        };
      })
    );

    return enriched;
  }),

  // 获取单个群的实时信息
  getGroupInfo: publicQuery
    .input(z.object({ groupId: z.string() }))
    .query(async ({ input }) => {
      return fetchGroupInfo(input.groupId);
    }),

  // 添加社群（管理员）
  create: adminQuery
    .input(
      z.object({
        groupId: z.string().min(5).max(12),
        displayName: z.string().optional(),
        note: z.string().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      // 验证群号是否已存在
      const existing = await db
        .select()
        .from(communities)
        .where(eq(communities.groupId, input.groupId));
      if (existing.length > 0) {
        throw new Error("该群号已存在");
      }

      await db.insert(communities).values({
        groupId: input.groupId,
        displayName: input.displayName || null,
        note: input.note || null,
        sortOrder: input.sortOrder || 0,
      });

      return { success: true };
    }),

  // 更新社群（管理员）
  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        displayName: z.string().optional(),
        note: z.string().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db
        .update(communities)
        .set(data)
        .where(eq(communities.id, id));
      return { success: true };
    }),

  // 删除社群（管理员）
  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(communities).where(eq(communities.id, input.id));
      return { success: true };
    }),
});
