import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Use your env variable correctly
        const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });

        if (!res.ok) {
            return NextResponse.json({ message: "Failed to login" }, { status: 401 });
        }

        const data = await res.json();
        const cookieStore = await cookies();

        // 1. MATCH THE NAME: Use the same name your GitHub login uses!
        // 2. SAME SITE: Use "lax" to prevent redirect loops
        cookieStore.set("better-auth.session_token", data.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return NextResponse.json({ user: data.user });
    } catch (error) {
        return NextResponse.json({ message: "Internal Error" }, { status: 500 });
    }
}