import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Class from "@/models/Class";
import Teacher from "@/models/Teacher";
import Student from "@/models/Student";
import bcrypt from "bcryptjs";

export async function GET() {
    await connectDB();

    try {
        // Check if admin exists
        const adminExists = await User.findOne({ role: "admin" });
        if (adminExists) {
            return NextResponse.json({ message: "Admin already exists", admin: adminExists.username });
        }

        // Create Admin
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await User.create({
            username: "admin",
            password: hashedPassword,
            role: "admin",
            email: "admin@school.com",
        });

        // Create Classes
        const class10A = await Class.create({ name: "Class 10", section: "A" });
        const class10B = await Class.create({ name: "Class 10", section: "B" });

        // Create Teacher
        const teacherUser = await User.create({
            username: "teacher1",
            password: hashedPassword,
            role: "teacher",
            email: "teacher1@school.com",
        });

        await Teacher.create({
            user: teacherUser._id,
            name: "John Doe",
            subject: "Mathematics",
            qualification: "M.Sc. Math",
            contact: "1234567890",
        });

        // Create Student
        const studentUser = await User.create({
            username: "student1",
            password: hashedPassword,
            role: "student",
            email: "student1@school.com",
        });

        await Student.create({
            user: studentUser._id,
            name: "Alice Smith",
            rollNumber: "1001",
            class: class10A._id,
            gender: "female",
            guardianName: "Bob Smith",
            contact: "0987654321",
        });

        return NextResponse.json({ message: "Database seeded successfully" });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
