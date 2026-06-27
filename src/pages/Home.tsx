import { trpc } from "@/providers/trpc";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Users, ExternalLink } from "lucide-react";

interface GroupInfo {
  group_id: string;
  group_name: string;
  avatar_url: string;
  description: string;
  member_count: number;
  max_member_count: number;
  join_url: string;
}

interface EnrichedCommunity {
  id: number;
  groupId: string;
  displayName: string | null;
  note: string | null;
  sortOrder: number;
  realTimeInfo: GroupInfo | null;
}

export default function Home() {
  const { data: communities, isLoading } =
    trpc.community.listWithInfo.useQuery();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-white tracking-tight">
            EC 社群数据中心
          </h1>
          <Badge variant="secondary" className="bg-white/10 text-white/80">
            {communities?.length ?? 0} 个社群
          </Badge>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {communities?.map((c: EnrichedCommunity) => (
              <CommunityCard key={c.id} community={c} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function SkeletonCard() {
  return (
    <Card className="border-white/10 bg-white/5 backdrop-blur">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <Skeleton className="h-12 w-12 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Skeleton className="h-3 w-full mb-2" />
        <Skeleton className="h-3 w-2/3" />
      </CardContent>
    </Card>
  );
}

function CommunityCard({ community }: { community: EnrichedCommunity }) {
  const info = community.realTimeInfo;
  const displayName = community.displayName || info?.group_name || `群 ${community.groupId}`;
  const avatar = info?.avatar_url || "";
  const memberCount = info?.member_count ?? 0;
  const maxCount = info?.max_member_count ?? 2000;
  const description = info?.description || community.note || "暂无简介";
  const joinUrl = info?.join_url || `https://qm.qq.com/cgi-bin/qm/qr?k=${community.groupId}`;
  const fillPercent = maxCount > 0 ? Math.round((memberCount / maxCount) * 100) : 0;

  const getProgressColor = () => {
    if (fillPercent >= 90) return "bg-red-500";
    if (fillPercent >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <Card className="group border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] cursor-default overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            {avatar ? (
              <img
                src={avatar}
                alt={displayName}
                className="h-12 w-12 rounded-lg object-cover ring-2 ring-white/10"
                loading="lazy"
              />
            ) : (
              <div className="h-12 w-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-white truncate" title={displayName}>
              {displayName}
            </h3>
            <p className="text-xs text-white/50">{community.groupId}</p>
          </div>
          <a
            href={joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-white/10"
            title="加入群聊"
          >
            <ExternalLink className="h-4 w-4 text-white/60" />
          </a>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {/* Description */}
        <p className="text-xs text-white/40 line-clamp-2 h-8">
          {description}
        </p>

        {/* Member Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-white/50 flex items-center gap-1">
              <Users className="h-3 w-3" />
              群成员
            </span>
            <span className="text-white/70 font-mono">
              {memberCount} / {maxCount}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full ${getProgressColor()} transition-all duration-500`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
          <p className="text-[10px] text-right text-white/30">
            使用率 {fillPercent}%
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
