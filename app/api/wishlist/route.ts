import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { verifyToken } from "@/lib/auth";
import { db } from "@/db";
import { foodcards, wishlists } from "@/db/schema";

async function getUserId(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;
    if (!token) return null;
    const payload = await verifyToken(token);
    return payload.id ?? null;
  } catch {
    return null;
  }
}

export async function GET() {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await db
      .select({
        id: foodcards.id,
        name: foodcards.name,
        description: foodcards.description,
        price: foodcards.price,
        image: foodcards.image,
        category: foodcards.category,
        section: foodcards.section,
        subsection: foodcards.subsection,
        addedAt: wishlists.createdAt,
      })
      .from(wishlists)
      .innerJoin(foodcards, eq(wishlists.foodId, foodcards.id))
      .where(eq(wishlists.userId, userId))
      .orderBy(desc(wishlists.createdAt));

    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/wishlist error:", error);
    return NextResponse.json(
      { message: "Failed to fetch wishlist" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const foodId = Number(body?.foodId);

    if (!Number.isInteger(foodId) || foodId <= 0) {
      return NextResponse.json({ message: "Invalid foodId" }, { status: 400 });
    }

    await db
      .insert(wishlists)
      .values({ userId, foodId })
      .onConflictDoNothing({ target: [wishlists.userId, wishlists.foodId] });

    return NextResponse.json({ saved: true, foodId }, { status: 201 });
  } catch (error) {
    console.error("POST /api/wishlist error:", error);
    return NextResponse.json(
      { message: "Failed to save to wishlist" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const foodId = Number(req.nextUrl.searchParams.get("foodId"));

    if (!Number.isInteger(foodId) || foodId <= 0) {
      return NextResponse.json({ message: "Invalid foodId" }, { status: 400 });
    }

    await db
      .delete(wishlists)
      .where(and(eq(wishlists.userId, userId), eq(wishlists.foodId, foodId)));

    return NextResponse.json({ removed: true, foodId });
  } catch (error) {
    console.error("DELETE /api/wishlist error:", error);
    return NextResponse.json(
      { message: "Failed to remove from wishlist" },
      { status: 500 }
    );
  }
}