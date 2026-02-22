import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { collections, bookmarks } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = parseInt(id);

  // Unlink bookmarks from this collection
  await db
    .update(bookmarks)
    .set({ collectionId: null })
    .where(eq(bookmarks.collectionId, numId));

  const result = await db
    .delete(collections)
    .where(eq(collections.id, numId))
    .returning();

  if (result.length === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
