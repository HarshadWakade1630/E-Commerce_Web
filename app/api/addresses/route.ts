import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { verifyToken } from "@/lib/auth";
import { db } from "@/db";
import { addresses } from "@/db/schema";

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
    const rows = await db
      .select()
      .from(addresses)
      .where(eq(addresses.userId, userId))
      .orderBy(desc(addresses.isDefault), desc(addresses.updatedAt));

    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET /api/addresses error:", error);
    return NextResponse.json(
      { message: "Failed to fetch addresses" },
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
    const label = String(body?.label || "Home").trim();
    const fullName = String(body?.fullName || "").trim();
    const phone = String(body?.phone || "").trim();
    const street = String(body?.street || "").trim();
    const city = String(body?.city || "").trim();
    const state = String(body?.state || "").trim();
    const postalCode = String(body?.postalCode || "").trim();
    const country = String(body?.country || "").trim();
    const latitude =
      body?.latitude !== undefined && body?.latitude !== null
        ? Number(body.latitude)
        : null;
    const longitude =
      body?.longitude !== undefined && body?.longitude !== null
        ? Number(body.longitude)
        : null;

    if (!fullName || !phone || !street || !city) {
      return NextResponse.json(
        { message: "Name, phone, street, and city are required" },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: addresses.id })
      .from(addresses)
      .where(eq(addresses.userId, userId));

    const shouldBeDefault = Boolean(body?.isDefault) || existing.length === 0;

    if (shouldBeDefault) {
      await db
        .update(addresses)
        .set({ isDefault: false })
        .where(eq(addresses.userId, userId));
    }

    const [created] = await db
      .insert(addresses)
      .values({
        userId,
        label,
        fullName,
        phone,
        street,
        city,
        state,
        postalCode,
        country,
        latitude: Number.isFinite(latitude) ? latitude : null,
        longitude: Number.isFinite(longitude) ? longitude : null,
        isDefault: shouldBeDefault,
      })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("POST /api/addresses error:", error);
    return NextResponse.json(
      { message: "Failed to save address" },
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
    const id = Number(body?.id);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ message: "Invalid address id" }, { status: 400 });
    }

    if (body?.setDefaultOnly) {
      await db
        .update(addresses)
        .set({ isDefault: false })
        .where(eq(addresses.userId, userId));

      await db
        .update(addresses)
        .set({ isDefault: true, updatedAt: new Date() })
        .where(and(eq(addresses.id, id), eq(addresses.userId, userId)));

      return NextResponse.json({ updated: true, id });
    }

    const fullName = String(body?.fullName || "").trim();
    const phone = String(body?.phone || "").trim();
    const street = String(body?.street || "").trim();
    const city = String(body?.city || "").trim();

    if (!fullName || !phone || !street || !city) {
      return NextResponse.json(
        { message: "Name, phone, street, and city are required" },
        { status: 400 }
      );
    }

    if (body?.isDefault) {
      await db
        .update(addresses)
        .set({ isDefault: false })
        .where(eq(addresses.userId, userId));
    }

    const latitude =
      body?.latitude !== undefined && body?.latitude !== null
        ? Number(body.latitude)
        : null;
    const longitude =
      body?.longitude !== undefined && body?.longitude !== null
        ? Number(body.longitude)
        : null;

    const [updated] = await db
      .update(addresses)
      .set({
        label: String(body?.label || "Home").trim(),
        fullName,
        phone,
        street,
        city,
        state: String(body?.state || "").trim(),
        postalCode: String(body?.postalCode || "").trim(),
        country: String(body?.country || "").trim(),
        latitude: Number.isFinite(latitude) ? latitude : null,
        longitude: Number.isFinite(longitude) ? longitude : null,
        ...(body?.isDefault !== undefined ? { isDefault: Boolean(body.isDefault) } : {}),
        updatedAt: new Date(),
      })
      .where(and(eq(addresses.id, id), eq(addresses.userId, userId)))
      .returning();

    if (!updated) {
      return NextResponse.json({ message: "Address not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PATCH /api/addresses error:", error);
    return NextResponse.json(
      { message: "Failed to update address" },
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
    const id = Number(req.nextUrl.searchParams.get("id"));

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ message: "Invalid address id" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(addresses)
      .where(and(eq(addresses.id, id), eq(addresses.userId, userId)))
      .returning();

    // If the default address was deleted, promote the newest remaining one
    if (deleted?.isDefault) {
      const [next] = await db
        .select({ id: addresses.id })
        .from(addresses)
        .where(eq(addresses.userId, userId))
        .orderBy(desc(addresses.updatedAt))
        .limit(1);

      if (next) {
        await db
          .update(addresses)
          .set({ isDefault: true })
          .where(eq(addresses.id, next.id));
      }
    }

    return NextResponse.json({ removed: true, id });
  } catch (error) {
    console.error("DELETE /api/addresses error:", error);
    return NextResponse.json(
      { message: "Failed to delete address" },
      { status: 500 }
    );
  }
}