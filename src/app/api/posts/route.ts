// src/app/api/posts/route.ts
import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Post from '@/models/Post';

export async function GET() {
  try {
    await dbConnect();
    const posts = await Post.find().sort({ createdAt: -1 }); // پست‌ها از جدید به قدیم
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: "خطا در دریافت پست‌ها" }, { status: 500 });
  }
}

// ... متد POST که قبلاً داشتید را همین‌جا نگه دارید ...
