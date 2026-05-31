'use client';

import { useState, useEffect } from 'react';

export default function CreatePostPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [isAuthed, setIsAuthed] = useState<boolean | null>(null);
  const [passwordInput, setPasswordInput] = useState('');

  // ۱. بررسی وضعیت لاگین از localStorage
  useEffect(() => {
    const authed = localStorage.getItem('admin-authed');
    setIsAuthed(authed === 'true');
  }, []);

  // ۲. مدیریت لاگین
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (passwordInput === adminPassword) {
      localStorage.setItem('admin-authed', 'true');
      setIsAuthed(true);
      setPasswordInput('');
    } else {
      alert('پسورد اشتباه است');
    }
  };

  // ۳. مدیریت خروج
  const handleLogout = () => {
    localStorage.removeItem('admin-authed');
    setIsAuthed(false);
  };

  // ۴. ارسال فرم به API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });

      const data = await res.json();

      if (res.ok) {
        alert('پست با موفقیت ذخیره شد!');
        setTitle('');
        setContent('');
      } else {
        // استخراج پیام خطا از Zod یا خطای سرور
        const errorMsg = 
          data.error?.title?._errors?.[0] || 
          data.error?.content?._errors?.[0] || 
          data.error || 
          'خطایی در ذخیره پست رخ داد';
        alert(errorMsg);
      }
    } catch (err) {
      alert('خطای اتصال به سرور');
    } finally {
      setLoading(false);
    }
  };

  // ۵. نمایش وضعیت بارگذاری اولیه
  if (isAuthed === null) {
    return <div className="p-8 text-center text-gray-500">در حال بررسی دسترسی...</div>;
  }

  // ۶. نمایش فرم ورود اگر لاگین نیست
  if (!isAuthed) {
    return (
      <form onSubmit={handleLogin} className="p-8 max-w-sm mx-auto mt-16 border rounded-xl shadow-lg bg-white">
        <h1 className="text-xl font-bold mb-6 text-center text-black">ورود مدیریت</h1>
        <input
          type="password"
          className="w-full border p-3 mb-4 text-black rounded focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="پسورد ادمین"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          required
        />
        <button className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold" type="submit">
          ورود
        </button>
      </form>
    );
  }

  // ۷. نمایش پنل ایجاد پست
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-black">پنل ایجاد پست</h1>
        <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">خروج از پنل</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">عنوان پست</label>
          <input
            className="w-full border p-3 text-black rounded focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="عنوان را وارد کنید"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">متن پست (Markdown)</label>
          <textarea
            className="w-full border p-3 text-black rounded h-64 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="محتوای پست را بنویسید..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>
        <button
          disabled={loading}
          className={`w-full p-4 text-white font-bold rounded transition ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'در حال ارسال...' : 'انتشار پست'}
        </button>
      </form>
    </div>
  );
}
