import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Notice from "@/models/Notice";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
    await connectDB();
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const role = session.user.role;
    let query = {};

    if (role === "student") {
        query = { audience: { $in: ["all", "students"] } };
    } else if (role === "teacher") {
        query = { audience: { $in: ["all", "teachers"] } };
    }
    // Admin sees all

    try {
        const notices = await Notice.find(query).populate("postedBy", "username").sort({ date: -1 });
        return NextResponse.json(notices);
    } catch (err) {
        return NextResponse.json({ error: "Failed to fetch notices" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    const session = await getServerSession(authOptions);
    // Only Admin and Teacher can post
    if (!session || (session.user.role !== "admin" && session.user.role !== "teacher")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { title, content, audience } = body;

        const newNotice = await Notice.create({
            title,
            content,
            audience,
            postedBy: session.user.id,
        });

        return NextResponse.json(newNotice, { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || "Failed to post notice" }, { status: 500 });
    }
}
