import { Users, GraduationCap, UserPlus, BookOpen } from "lucide-react";
import Link from "next/link";
import connectDB from "@/lib/db";
import Student from "@/models/Student";
import Teacher from "@/models/Teacher";
import Class from "@/models/Class";

async function getStats() {
    await connectDB();
    const studentCount = await Student.countDocuments();
    const teacherCount = await Teacher.countDocuments();
    const classCount = await Class.countDocuments();
    return { studentCount, teacherCount, classCount };
}

export default async function AdminDashboard() {
    const stats = await getStats();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-md flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600 mr-4">
                        <GraduationCap className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Students</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.studentCount}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md flex items-center">
                    <div className="p-3 bg-green-100 rounded-full text-green-600 mr-4">
                        <UserPlus className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Teachers</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.teacherCount}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md flex items-center">
                    <div className="p-3 bg-purple-100 rounded-full text-purple-600 mr-4">
                        <BookOpen className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Classes</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.classCount}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/admin/students/add" className="p-4 bg-blue-50 text-blue-700 rounded-lg text-center hover:bg-blue-100 transition">
                            Add Student
                        </Link>
                        <Link href="/admin/teachers/add" className="p-4 bg-green-50 text-green-700 rounded-lg text-center hover:bg-green-100 transition">
                            Add Teacher
                        </Link>
                        <Link href="/admin/notices/add" className="p-4 bg-yellow-50 text-yellow-700 rounded-lg text-center hover:bg-yellow-100 transition">
                            Post Notice
                        </Link>
                        <Link href="/admin/classes" className="p-4 bg-purple-50 text-purple-700 rounded-lg text-center hover:bg-purple-100 transition">
                            Manage Classes
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Notices</h2>
                    <p className="text-gray-500 text-sm">No recent notices found.</p>
                    {/* List notices here */}
                </div>
            </div>
        </div>
    );
}
