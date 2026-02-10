import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Attendance from "@/models/Attendance";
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
    const studentId = searchParams.get("studentId");
    const classId = searchParams.get("classId");
    const date = searchParams.get("date");

    let query: any = {};

    if (session.user.role === "student") {
        const studentProfile = await Student.findOne({ user: session.user.id });
        if (!studentProfile) return NextResponse.json([]);
        query = { student: studentProfile._id };
    } else if (studentId) {
        query = { student: studentId };
    }

    if (classId) query.class = classId;
    if (date) {
        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);
        query.date = { $gte: startDate, $lte: endDate };
    }

    try {
        const attendance = await Attendance.find(query)
            .populate("student", "name rollNumber")
            .populate("class", "name section")
            .sort({ date: -1 });
        return NextResponse.json(attendance);
    } catch (err) {
        return NextResponse.json({ error: "Failed to fetch attendance" }, { status: 500 });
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
        const { classId, date, records } = body;
        // records: [{ studentId, status }]

        // Upsert attendance
        const operations = records.map((record: any) => ({
            updateOne: {
                filter: { student: record.studentId, date: new Date(date), class: classId },
                update: { $set: { status: record.status } },
                upsert: true,
            },
        }));

        await Attendance.bulkWrite(operations);

        return NextResponse.json({ message: "Attendance marked successfully" }, { status: 200 });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || "Failed to mark attendance" }, { status: 500 });
    }
}
