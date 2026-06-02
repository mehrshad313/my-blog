import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Post from "@/models/Post";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await dbConnect();
    await Post.findByIdAndDelete(id);

    return NextResponse.json({
      message: "پست با موفقیت حذف شد",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "خطا در حذف پست" },
      { status: 500 }
    );
  }
}