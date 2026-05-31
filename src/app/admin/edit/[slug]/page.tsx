'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function EditPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    // گرفتن اطلاعات پست برای نمایش در فرم
    fetch(`/api/posts/${slug}`)
      .then(res => res.json())
      .then(data => {
        setPost(data);
        setTitle(data.title);
        setContent(data.content);
      });
  }, [slug]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    // اینجا متد PUT را صدا می‌زنیم (که باید در API پیاده کنیم)
    await fetch(`/api/posts/${post._id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content }),
    });
    alert('پست با موفقیت ویرایش شد');
  };

  if (!post) return <div>در حال بارگذاری...</div>;

  return (
    <form onSubmit={handleUpdate} className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">ویرایش پست</h1>
      <input 
        value={title} 
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border mb-4" 
      />
      <textarea 
        value={content} 
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-2 border mb-4 h-40" 
      />
      <button type="submit" className="bg-green-500 text-white p-2 rounded">ذخیره تغییرات</button>
    </form>
  );
}
