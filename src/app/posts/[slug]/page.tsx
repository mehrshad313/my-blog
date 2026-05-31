import { dbConnect } from "@/lib/mongodb";
import Post from "@/models/Post";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await dbConnect();
  
  // پیدا کردن پست از دیتابیس
  const post = await Post.findOne({ slug });

  if (!post) {
    return <div>پست پیدا نشد!</div>;
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm opacity-70 mb-6">
        {/* تاریخ را اگر در مدل دارید نمایش دهید */}
        تاریخ: {new Date(post.createdAt).toLocaleDateString('fa-IR')}
      </div>

      <article className="prose max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </ReactMarkdown>
      </article>
    </main>
  );
}
