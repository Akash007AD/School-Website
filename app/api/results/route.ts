import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Result from "@/models/Result";
import Student from "@/models/Student";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
    await connectDB();
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const studentId = searchParams.get("studentId"); // For teacher/admin to filter

    let query = {};
    if (session.user.role === "student") {
        // Student can only see their own results
        // We need to find the student profile associated with this user
        const studentProfile = await Student.findOne({ user: session.user.id });
        if (!studentProfile) return NextResponse.json([]);
        query = { student: studentProfile._id };
    } else if (studentId) {
        query = { student: studentId };
    }

    try {
        const results = await Result.find(query)
            .populate("student", "name rollNumber")
            .populate("class", "name section")
            .sort({ date: -1 });
        return NextResponse.json(results);
    } catch (err) {
        return NextResponse.json({ error: "Failed to fetch results" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    const session = await getServerSession(authOptions);
    if (!session || (session.user.role !== "admin" && session.user.role !== "teacher")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { studentId, classId, examType, subjects } = body;

        // Calculate total and percentage
        let totalMarks = 0;
        let maxMarks = 0;
        subjects.forEach((subj: any) => {
            totalMarks += Number(subj.marks);
            maxMarks += Number(subj.total);
        });
        const percentage = maxMarks > 0 ? (totalMarks / maxMarks) * 100 : 0;

        const newResult = await Result.create({
            student: studentId,
            class: classId,
            examType,
            subjects,
            totalMarks,
            percentage,
        });

        return NextResponse.json(newResult, { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || "Failed to upload result" }, { status: 500 });
    }
}
