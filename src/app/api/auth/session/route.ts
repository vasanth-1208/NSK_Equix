import { NextRequest, NextResponse } from "next/server";
import type { WithId } from "mongodb";
import { getMongoDb } from "../../../../lib/mongodb";
import type { AuthSession } from "../../../../lib/auth-session";

export const runtime = "nodejs";

const COLLECTION_NAME = "auth_sessions";
const COOKIE_NAME = "equix_session_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

type SessionPayload = Omit<AuthSession, "sessionId" | "createdAt" | "updatedAt">;

async function getSessionCollection() {
  const db = await getMongoDb();
  return db.collection<AuthSession>(COLLECTION_NAME);
}

function buildCookieValue(sessionId: string) {
  return {
    name: COOKIE_NAME,
    value: sessionId,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  };
}

export async function GET(request: NextRequest) {
  const sessionId = request.cookies.get(COOKIE_NAME)?.value;
  if (!sessionId) {
    return NextResponse.json({ session: null }, { status: 404 });
  }

  const collection = await getSessionCollection();
  const session = await collection.findOne({ sessionId });
  if (!session) {
    const response = NextResponse.json({ session: null }, { status: 404 });
    response.cookies.set({ ...buildCookieValue(""), maxAge: 0 });
    return response;
  }

  await collection.updateOne(
    { sessionId },
    { $set: { updatedAt: new Date().toISOString() } }
  );

  const { _id, ...sessionData } = session as WithId<AuthSession>;
  return NextResponse.json({ session: sessionData });
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Partial<SessionPayload> | null;
  if (!body?.role || !body?.mode || !body?.nextPath) {
    return NextResponse.json({ error: "Invalid auth session payload." }, { status: 400 });
  }

  const now = new Date().toISOString();
  const session: AuthSession = {
    sessionId: globalThis.crypto?.randomUUID?.() ?? `session_${Date.now()}`,
    role: body.role,
    email: body.email?.trim() || undefined,
    name: body.name?.trim() || undefined,
    mode: body.mode,
    nextPath: body.nextPath,
    createdAt: now,
    updatedAt: now,
  };

  const collection = await getSessionCollection();
  await collection.insertOne(session);

  const response = NextResponse.json({ session });
  response.cookies.set(buildCookieValue(session.sessionId));
  return response;
}

export async function DELETE(request: NextRequest) {
  const sessionId = request.cookies.get(COOKIE_NAME)?.value;
  const response = NextResponse.json({ ok: true });

  if (sessionId) {
    const collection = await getSessionCollection();
    await collection.deleteOne({ sessionId });
  }

  response.cookies.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
