import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Teacher from "@/models/Teacher";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { z } from "zod";

export async function GET() {
    await connectDB();
    try {
        const teachers = await Teacher.find({})
            .populate("user", "username email")
            .sort({ name: 1 });
        return NextResponse.json(teachers);
    } catch (err) {
        return NextResponse.json({ error: "Failed to fetch teachers" }, { status: 500 });
    }
}

const teacherSchema = z.object({
    name: z.string().min(1, "Name is required"),
    username: z.string().min(3, "Username must be at least 3 chars"),
    password: z.string().min(6, "Password must be at least 6 chars"),
    email: z.string().email("Invalid email").optional().or(z.literal("")),
    subject: z.string().min(1, "Subject is required"),
    qualification: z.string().optional(),
    contact: z.string().optional(),
});

export async function POST(req: Request) {
    await connectDB();
    try {
        const body = await req.json();
        const validation = teacherSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const { name, username, password, email, subject, qualification, contact } = validation.data;

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return NextResponse.json({ error: "Username already taken" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            password: hashedPassword,
            email,
            role: "teacher",
        });

        const newTeacher = await Teacher.create({
            user: newUser._id,
            name,
            subject,
            qualification,
            contact,
        });

        return NextResponse.json(newTeacher, { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || "Failed to create teacher" }, { status: 500 });
    }
}
