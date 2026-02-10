"use client";

import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { format } from "date-fns";

export default function MarkAttendancePage() {
    const [classes, setClasses] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);
    const [selectedClass, setSelectedClass] = useState("");
    const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
    const [attendance, setAttendance] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchClasses();
    }, []);

    useEffect(() => {
        if (selectedClass) {
            fetchStudents(selectedClass);
            // Reset attendance when class/date changes? 
            // Ideally fetch existing attendance for that date if marked.
            // For simplicity, defaulting to 'present' or empty.
            setAttendance({});
        }
    }, [selectedClass]);

    const fetchClasses = async () => {
        const res = await fetch("/api/classes");
        const data = await res.json();
        if (Array.isArray(data)) setClasses(data);
    };

    const fetchStudents = async (classId: string) => {
        const res = await fetch(`/api/students?classId=${classId}`);
        const data = await res.json();
        if (Array.isArray(data)) {
            setStudents(data);
            // Initialize all as present by default
            const initialAttendance: Record<string, string> = {};
            data.forEach(std => initialAttendance[std._id] = "present");
            setAttendance(initialAttendance);
        }
    };

    const handleStatusChange = (studentId: string, status: string) => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const records = Object.entries(attendance).map(([studentId, status]) => ({
                studentId,
                status,
            }));

            const res = await fetch("/api/attendance", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    classId: selectedClass,
                    date,
                    records
                }),
            });

            if (!res.ok) throw new Error("Failed to submit attendance");

            toast.success("Attendance marked successfully");
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Mark Attendance</h1>

            <div className="bg-white p-6 rounded-lg shadow-md mb-6 flex flex-col md:flex-row gap-4 items-end">
                <div className="w-full md:w-1/3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                    <select
                        className="w-full border border-gray-300 rounded-md p-2"
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                    >
                        <option value="">Select Class</option>
                        {classes.map(cls => (
                            <option key={cls._id} value={cls._id}>{cls.name} ({cls.section})</option>
                        ))}
                    </select>
                </div>
                <div className="w-full md:w-1/3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                        type="date"
                        className="w-full border border-gray-300 rounded-md p-2"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
            </div>

            {students.length > 0 && (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {students.map(student => (
                                <tr key={student._id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.rollNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <div className="flex gap-4">
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name={`status-${student._id}`}
                                                    checked={attendance[student._id] === "present"}
                                                    onChange={() => handleStatusChange(student._id, "present")}
                                                    className="text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-green-700">Present</span>
                                            </label>
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name={`status-${student._id}`}
                                                    checked={attendance[student._id] === "absent"}
                                                    onChange={() => handleStatusChange(student._id, "absent")}
                                                    className="text-red-600 focus:ring-red-500"
                                                />
                                                <span className="text-red-700">Absent</span>
                                            </label>
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name={`status-${student._id}`}
                                                    checked={attendance[student._id] === "late"}
                                                    onChange={() => handleStatusChange(student._id, "late")}
                                                    className="text-yellow-600 focus:ring-yellow-500"
                                                />
                                                <span className="text-yellow-700">Late</span>
                                            </label>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="p-4 border-t bg-gray-50 flex justify-end">
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-blue-300 font-medium"
                        >
                            {loading ? "Submitting..." : "Submit Attendance"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
