import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Class from "@/models/Class";

export async function GET() {
    await connectDB();
    try {
        const classes = await Class.find({}).sort({ name: 1, section: 1 });
        return NextResponse.json(classes);
    } catch (err) {
        return NextResponse.json({ error: "Failed to fetch classes" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const body = await req.json();
        const { name, section } = body;

        if (!name || !section) {
            return NextResponse.json({ error: "Name and Section are required" }, { status: 400 });
        }

        const existingClass = await Class.findOne({ name, section });
        if (existingClass) {
            return NextResponse.json({ error: "Class already exists" }, { status: 400 });
        }

        const newClass = await Class.create({ name, section });
        return NextResponse.json(newClass, { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || "Failed to create class" }, { status: 500 });
    }
}
