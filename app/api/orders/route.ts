import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq, sql } from "drizzle-orm";
import { verifyToken } from "@/lib/auth";
import { db } from "@/db";
import { foodcards, orders } from "@/db/schema";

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
        orderId: orders.id,
        id: foodcards.id,
        name: foodcards.name,
        description: foodcards.description,
        price: foodcards.price,
        image: foodcards.image,
        category: foodcards.category,
        section: foodcards.section,
        subsection: foodcards.subsection,
        quantity: orders.quantity,
        totalPrice: orders.totalPrice,
        status: orders.status,
        addedAt: orders.createdAt,
      })
      .from(orders)
      .innerJoin(foodcards, eq(orders.foodId, foodcards.id))
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.updatedAt));

    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { message: "Failed to fetch orders" },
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
    const quantity = Number(body?.quantity ?? 1);

    if (!Number.isInteger(foodId) || foodId <= 0) {
      return NextResponse.json({ message: "Invalid foodId" }, { status: 400 });
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return NextResponse.json({ message: "Invalid quantity" }, { status: 400 });
    }

    const [food] = await db
      .select({ id: foodcards.id, price: foodcards.price })
      .from(foodcards)
      .where(eq(foodcards.id, foodId));

    if (!food) {
      return NextResponse.json({ message: "Food item not found" }, { status: 404 });
    }

    await db
      .insert(orders)
      .values({
        userId,
        foodId,
        quantity,
        totalPrice: food.price * quantity,
        status: "In Cart",
      })
      .onConflictDoUpdate({
        target: [orders.userId, orders.foodId],
        set: {
          quantity: sql`${orders.quantity} + ${quantity}`,
          totalPrice: sql`(${orders.quantity} + ${quantity}) * ${food.price}`,
          updatedAt: new Date(),
        },
      });

    return NextResponse.json({ saved: true, foodId, quantity }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { message: "Failed to add to orders" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const foodId = Number(body?.foodId);
    const quantity = Number(body?.quantity);

    if (!Number.isInteger(foodId) || foodId <= 0) {
      return NextResponse.json({ message: "Invalid foodId" }, { status: 400 });
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return NextResponse.json({ message: "Invalid quantity" }, { status: 400 });
    }

    const [food] = await db
      .select({ price: foodcards.price })
      .from(foodcards)
      .where(eq(foodcards.id, foodId));

    if (!food) {
      return NextResponse.json({ message: "Food item not found" }, { status: 404 });
    }

    await db
      .update(orders)
      .set({
        quantity,
        totalPrice: food.price * quantity,
        updatedAt: new Date(),
      })
      .where(and(eq(orders.userId, userId), eq(orders.foodId, foodId)));

    return NextResponse.json({ updated: true, foodId, quantity });
  } catch (error) {
    console.error("PATCH /api/orders error:", error);
    return NextResponse.json(
      { message: "Failed to update order quantity" },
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
      .delete(orders)
      .where(and(eq(orders.userId, userId), eq(orders.foodId, foodId)));

    return NextResponse.json({ removed: true, foodId });
  } catch (error) {
    console.error("DELETE /api/orders error:", error);
    return NextResponse.json(
      { message: "Failed to remove from orders" },
      { status: 500 }
    );
  }
}