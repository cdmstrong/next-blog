import { getAllPosts } from "@/lib/guides";
import { getAllResources } from "@/lib/resources";
import { getStatsSummary } from "@/lib/stats";

export const dynamic = "force-dynamic"; // stats must be real-time

export default function AdminDashboardPage() {
  const posts = getAllPosts();
  const resources = getAllResources();
  const statsData = getStatsSummary(30);

  const stats = [
    {
      label: "博客文章",
      value: posts.length,
      icon: "📝",
      color: "bg-blue-500",
    },
    {
      label: "资源文件",
      value: resources.length,
      icon: "📦",
      color: "bg-green-500",
    },
    {
      label: "总标签数",
      value: new Set([...posts.flatMap((p) => p.tags)]).size,
      icon: "🏷️",
      color: "bg-purple-500",
    },
    {
      label: "总阅读量",
      value: statsData.totalViews,
      icon: "👁️",
      color: "bg-amber-500",
    },
    {
      label: "总访客数",
      value: statsData.totalVisitors,
      icon: "👥",
      color: "bg-cyan-500",
    },
    {
      label: "今日阅读",
      value: statsData.todayViews,
      icon: "📊",
      color: "bg-rose-500",
    },
  ];

  return (
    <div className="p-6 lg:p-8 pt-20 lg:pt-8">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
        仪表盘
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                  {stat.value.toLocaleString()}
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-white text-2xl`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Top Articles by Views */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            热门文章
          </h2>
          {statsData.topArticles.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              暂无阅读数据
            </p>
          ) : (
            <div className="space-y-3">
              {statsData.topArticles.slice(0, 10).map((article, idx) => (
                <div
                  key={article.slug}
                  className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-sm font-medium text-zinc-400 dark:text-zinc-500 w-6 shrink-0">
                      {idx + 1}.
                    </span>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {article.slug}
                    </p>
                  </div>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 shrink-0 ml-2">
                    {article.totalViews.toLocaleString()} 次
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Daily Stats (last 14 days) */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            近期趋势
          </h2>
          {statsData.dailyStats.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              暂无访问数据
            </p>
          ) : (
            <div className="space-y-3">
              {statsData.dailyStats.slice(0, 14).map((day) => (
                <div
                  key={day.date}
                  className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
                >
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">
                    {day.date}
                  </span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      👥 {day.visitors}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      👁️ {day.pageViews}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            最近文章
          </h2>
          {posts.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              暂无文章
            </p>
          ) : (
            <div className="space-y-3">
              {posts.slice(0, 5).map((post) => (
                <div
                  key={post.slug}
                  className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {post.title}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {post.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            最近资源
          </h2>
          {resources.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              暂无资源
            </p>
          ) : (
            <div className="space-y-3">
              {resources.slice(0, 5).map((resource) => (
                <div
                  key={resource.id}
                  className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {resource.title}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {resource.category} · {resource.size}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
