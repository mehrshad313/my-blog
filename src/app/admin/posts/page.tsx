'use client';
import { useEffect, useState } from 'react';

export default function AdminPostsPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/posts') // فرض می‌کنیم یک GET هم برای لیست کردن دارید
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  const deletePost = async (id: string) => {
    if (!confirm('آیا مطمئن هستید؟')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    setPosts(posts.filter((p: any) => p._id !== id));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">مدیریت پست‌ها</h1>
      <table className="w-full text-right border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">عنوان</th>
            <th className="p-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post: any) => (
            <tr key={post._id} className="border-b">
              <td className="p-2">{post.title}</td>
              <td className="p-2">
                <a href={`/admin/edit/${post.slug}`} className="text-blue-500 mr-4">ویرایش</a>
                <button onClick={() => deletePost(post._id)} className="text-red-500">حذف</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
