import { dbConnect } from "@/lib/mongodb";
import Post from "@/models/Post";
import Link from "next/link";

export default async function Home() {
  await dbConnect();
  const posts = await Post.find({}).sort({ createdAt: -1 }); // پست‌های جدیدتر اول نمایش داده شوند

  return (
    <main className="max-w-4xl mx-auto p-6">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">وبلاگ من</h1>
        <p className="mt-2 text-gray-600">نوشته‌هایی درباره برنامه‌نویسی و زندگی</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post: any) => (
          <Link href={`/posts/${post.slug}`} key={post._id.toString()}>
            <div className="group p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleDateString('fa-IR')}
              </p>
              <div className="mt-4 text-gray-700 line-clamp-3">
                {post.content.substring(0, 100)}...
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
