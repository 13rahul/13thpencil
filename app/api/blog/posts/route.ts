import { NextResponse } from "next/server";
import { fetchBlogCards } from "@/lib/blog";

export const revalidate = 600;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const raw = Number(searchParams.get("limit") || "6");
    const limit = Number.isFinite(raw) ? raw : 6;
    const posts = await fetchBlogCards(limit);
    return NextResponse.json(
      { posts },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
        },
      },
    );
  } catch (error) {
    console.error("blog posts", error);
    return NextResponse.json({ posts: [], error: "unavailable" }, { status: 502 });
  }
}
