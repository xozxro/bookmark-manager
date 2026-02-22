import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bookmarks } from "@/lib/schema";
import { like, eq, desc, and, or, SQL } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const tag = searchParams.get("tag");
  const collectionId = searchParams.get("collectionId");

  const conditions: SQL[] = [];

  if (search) {
    conditions.push(
      or(
        like(bookmarks.title, `%${search}%`),
        like(bookmarks.url, `%${search}%`),
        like(bookmarks.description, `%${search}%`)
      )!
    );
  }
  if (tag) {
    conditions.push(like(bookmarks.tags, `%${tag}%`));
  }
  if (collectionId) {
    conditions.push(eq(bookmarks.collectionId, parseInt(collectionId)));
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const results = await db
    .select()
    .from(bookmarks)
    .where(where)
    .orderBy(desc(bookmarks.createdAt));

  return NextResponse.json(results);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { url, title, description, tags, collectionId } = body;

  if (!url?.trim() || !title?.trim()) {
    return NextResponse.json(
      { error: "URL and title are required" },
      { status: 400 }
    );
  }

  // Extract favicon
  let favicon: string | null = null;
  try {
    const domain = new URL(url).origin;
    favicon = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
  } catch {}

  const result = await db
    .insert(bookmarks)
    .values({
      url: url.trim(),
      title: title.trim(),
      description: description?.trim() || null,
      tags: tags?.trim() || "",
      collectionId: collectionId || null,
      favicon,
    })
    .returning();

  return NextResponse.json(result[0], { status: 201 });
}
