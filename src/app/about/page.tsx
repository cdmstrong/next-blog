import type { Metadata } from "next";
import { BookOpen, Download, Heart, MessageCircle, Video, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "关于本站",
  description: "东哥科技博客 - 专注前沿AI技术分享，记录技术心得与实用资源",
  alternates: { canonical: "https://blog.dgkjchen.top/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
          关于本站
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          一个专注于技术分享和资源下载的个人博客
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3 mb-16">
        <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div className="w-12 h-12 rounded-full bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-4">
            <BookOpen className="h-6 w-6 text-white dark:text-zinc-900" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            技术博客
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            分享前端、后端、DevOps 等技术领域的学习心得和实践经验
          </p>
        </div>

        <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div className="w-12 h-12 rounded-full bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-4">
            <Download className="h-6 w-6 text-white dark:text-zinc-900" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            资源下载
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            提供精选的技术文档、代码示例、设计模板等实用资源
          </p>
        </div>

        <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div className="w-12 h-12 rounded-full bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center mb-4">
            <Heart className="h-6 w-6 text-white dark:text-zinc-900" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            开源精神
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            所有资源免费分享，遵循开源协议，欢迎交流和学习
          </p>
        </div>
      </div>

      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
          关于我
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
          我是一名热爱技术的开发者，喜欢探索新技术、分享学习心得。创建这个博客的初衷是记录自己的学习历程，同时也希望能帮助到更多志同道合的朋友。
        </p>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
          在这里，你可以找到我在前端开发、后端架构、DevOps 实践等方面的技术文章，以及我整理的各种实用资源。所有内容都是基于实际项目经验，力求做到深入浅出、实用性强。
        </p>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
          如果你有任何问题或建议，欢迎通过以下方式与我联系。让我们一起学习，共同进步！
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 not-prose">
          <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center shrink-0">
              <MessageCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">微信</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">dg_i688</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <div className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center shrink-0">
              <Video className="h-5 w-5 text-white dark:text-zinc-900" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">抖音 / 视频号</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">东哥科技</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">小红书</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">东哥科技</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
