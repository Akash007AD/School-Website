import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Student from "@/models/Student";
import User from "@/models/User";
import Class from "@/models/Class";
import bcrypt from "bcryptjs";
import { z } from "zod";

export async function GET(req: Request) {
    await connectDB();
    try {
        const { searchParams } = new URL(req.url);
        const classId = searchParams.get("classId");

        let query = {};
        if (classId) {
            query = { class: classId };
        }

        const students = await Student.find(query)
            .populate("class", "name section")
            .populate("user", "username email")
            .sort({ "class": 1, rollNumber: 1 });

        return NextResponse.json(students);
    } catch (err) {
        return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
    }
}

const studentSchema = z.object({
    name: z.string().min(1),
    email: z.string().email().optional().or(z.literal("")),
    username: z.string().min(3),
    password: z.string().min(6),
    classId: z.string().min(1),
    rollNumber: z.string().min(1),
    gender: z.enum(["male", "female", "other"]),
    guardianName: z.string().optional(),
    contact: z.string().optional(),
});

export async function POST(req: Request) {
    await connectDB();
    try {
        const body = await req.json();
        const validation = studentSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const { name, email, username, password, classId, rollNumber, gender, guardianName, contact } = validation.data;

        // Check existing user
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return NextResponse.json({ error: "Username already taken" }, { status: 400 });
        }

        // Check existing roll number in class? (Optional but good)
        const existingStudent = await Student.findOne({ rollNumber, class: classId }); // Unique roll per class usually, or global? Schema said unique global.
        // Schema said `rollNumber: { unique: true }`. So global unique.
        const duplicateRoll = await Student.findOne({ rollNumber });
        if (duplicateRoll) {
            return NextResponse.json({ error: "Roll Number already exists" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            password: hashedPassword,
            email,
            role: "student",
        });

        const newStudent = await Student.create({
            user: newUser._id,
            name,
            rollNumber,
            class: classId,
            gender,
            guardianName,
            contact,
        });

        return NextResponse.json(newStudent, { status: 201 });

    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: err.message || "Failed to create student" }, { status: 500 });
    }
}
