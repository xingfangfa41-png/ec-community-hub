import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

const client = createClient({
  url: process.env.DATABASE_URL || "",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const db = drizzle(client, { schema });

// 原始71个社群数据（来自你的HTML文件）
const rawCommunities = [
  { id: 1, groupId: "462149708", malePercent: 67, femalePercent: 24 },
  { id: 2, groupId: "389031214", malePercent: 0, femalePercent: 0 },
  { id: 3, groupId: "797945933", malePercent: 31, femalePercent: 0 },
  { id: 4, groupId: "558311422", malePercent: 0, femalePercent: 0 },
  { id: 5, groupId: "758526109", malePercent: 0, femalePercent: 0 },
  { id: 6, groupId: "225214201", malePercent: 37, femalePercent: 37 },
  { id: 7, groupId: "919936360", malePercent: 0, femalePercent: 0 },
  { id: 8, groupId: "33385097", malePercent: 25, femalePercent: 17 },
  { id: 9, groupId: "991957893", malePercent: 25, femalePercent: 13 },
  { id: 10, groupId: "375396864", malePercent: 19, femalePercent: 10 },
  { id: 11, groupId: "759612427", malePercent: 22, femalePercent: 8 },
  { id: 12, groupId: "958258709", malePercent: 0, femalePercent: 0 },
  { id: 13, groupId: "440309290", malePercent: 26, femalePercent: 11 },
  { id: 14, groupId: "951132121", malePercent: 16, femalePercent: 13 },
  { id: 15, groupId: "684452348", malePercent: 0, femalePercent: 0 },
  { id: 16, groupId: "608078232", malePercent: 0, femalePercent: 0 },
  { id: 17, groupId: "906143829", malePercent: 0, femalePercent: 0 },
  { id: 18, groupId: "929403356", malePercent: 42, femalePercent: 12 },
  { id: 19, groupId: "748606892", malePercent: 24, femalePercent: 4 },
  { id: 20, groupId: "273725271", malePercent: 18, femalePercent: 9 },
  { id: 21, groupId: "799088802", malePercent: 0, femalePercent: 0 },
  { id: 22, groupId: "951901455", malePercent: 22, femalePercent: 8 },
  { id: 23, groupId: "293156246", malePercent: 0, femalePercent: 0 },
  { id: 24, groupId: "536146406", malePercent: 22, femalePercent: 5 },
  { id: 25, groupId: "791673495", malePercent: 17, femalePercent: 6 },
  { id: 26, groupId: "447530326", malePercent: 24, femalePercent: 6 },
  { id: 27, groupId: "886096071", malePercent: 0, femalePercent: 0 },
  { id: 28, groupId: "152380645", malePercent: 11, femalePercent: 9 },
  { id: 29, groupId: "806250999", malePercent: 17, femalePercent: 14 },
  { id: 30, groupId: "909002571", malePercent: 25, femalePercent: 11 },
  { id: 31, groupId: "508820143", malePercent: 13, femalePercent: 6 },
  { id: 32, groupId: "155434297", malePercent: 27, femalePercent: 13 },
  { id: 33, groupId: "727381457", malePercent: 0, femalePercent: 0 },
  { id: 34, groupId: "1143088476", malePercent: 23, femalePercent: 4 },
  { id: 35, groupId: "1108369792", malePercent: 28, femalePercent: 3 },
  { id: 36, groupId: "945451547", malePercent: 34, femalePercent: 20 },
  { id: 37, groupId: "793929027", malePercent: 0, femalePercent: 0 },
  { id: 38, groupId: "818780071", malePercent: 18, femalePercent: 15 },
  { id: 39, groupId: "893011542", malePercent: 0, femalePercent: 0 },
  { id: 40, groupId: "517912748", malePercent: 0, femalePercent: 0 },
  { id: 41, groupId: "769376138", malePercent: 0, femalePercent: 0 },
  { id: 42, groupId: "483265449", malePercent: 0, femalePercent: 0 },
  { id: 43, groupId: "862340062", malePercent: 0, femalePercent: 0 },
  { id: 44, groupId: "799830009", malePercent: 0, femalePercent: 0 },
  { id: 45, groupId: "791361597", malePercent: 0, femalePercent: 0 },
  { id: 46, groupId: "750223296", malePercent: 0, femalePercent: 0 },
  { id: 47, groupId: "924965256", malePercent: 0, femalePercent: 0 },
  { id: 48, groupId: "808465988", malePercent: 24, femalePercent: 9 },
  { id: 49, groupId: "811076786", malePercent: 0, femalePercent: 0 },
  { id: 50, groupId: "827976658", malePercent: 15, femalePercent: 5 },
  { id: 51, groupId: "570200116", malePercent: 0, femalePercent: 0 },
  { id: 52, groupId: "162818530", malePercent: 0, femalePercent: 0 },
  { id: 53, groupId: "1020252035", malePercent: 0, femalePercent: 0 },
  { id: 54, groupId: "533117454", malePercent: 12, femalePercent: 5 },
  { id: 55, groupId: "960452894", malePercent: 0, femalePercent: 0 },
  { id: 56, groupId: "972735002", malePercent: 0, femalePercent: 0 },
  { id: 57, groupId: "849002357", malePercent: 7, femalePercent: 1 },
  { id: 58, groupId: "777818218", malePercent: 0, femalePercent: 0 },
  { id: 59, groupId: "762838836", malePercent: 0, femalePercent: 0 },
  { id: 60, groupId: "794832775", malePercent: 0, femalePercent: 0 },
  { id: 61, groupId: "821355745", malePercent: 0, femalePercent: 0 },
  { id: 62, groupId: "794887920", malePercent: 0, femalePercent: 0 },
  { id: 63, groupId: "929898949", malePercent: 0, femalePercent: 0 },
  { id: 64, groupId: "975266053", malePercent: 0, femalePercent: 0 },
  { id: 65, groupId: "907924469", malePercent: 0, femalePercent: 0 },
  { id: 66, groupId: "1025475883", malePercent: 0, femalePercent: 0 },
  { id: 67, groupId: "843021348", malePercent: 0, femalePercent: 0 },
  { id: 68, groupId: "157456256", malePercent: 0, femalePercent: 0 },
  { id: 69, groupId: "865515350", malePercent: 0, femalePercent: 0 },
  { id: 70, groupId: "594223722", malePercent: 0, femalePercent: 0 },
  { id: 71, groupId: "904088688", malePercent: 0, femalePercent: 0 },
];

async function seed() {
  console.log("Seeding communities...");

  // 清空现有数据
  await db.delete(schema.communities);

  // 插入数据
  for (const c of rawCommunities) {
    await db.insert(schema.communities).values({
      groupId: c.groupId,
      sortOrder: c.id,
    });
  }

  console.log(`Inserted ${rawCommunities.length} communities`);
}

seed()
  .then(() => {
    console.log("Done!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  });
