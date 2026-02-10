"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import clsx from "clsx";

interface AttendanceRecord {
    _id: string;
    date: string;
    status: "present" | "absent" | "late" | "excused";
}

export default function StudentAttendancePage() {
    const [records, setRecords] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ present: 0, absent: 0, late: 0, total: 0 });

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const res = await fetch("/api/attendance");
            const data = await res.json();
            if (Array.isArray(data)) {
                setRecords(data);
                calculateStats(data);
            }
        } catch (error) {
            console.error("Failed to fetch attendance");
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (data: AttendanceRecord[]) => {
        const s = { present: 0, absent: 0, late: 0, total: data.length };
        data.forEach(r => {
            if (r.status === 'present') s.present++;
            else if (r.status === 'absent') s.absent++;
            else if (r.status === 'late') s.late++;
        });
        setStats(s);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'present': return 'bg-green-100 text-green-800 border-green-200';
            case 'absent': return 'bg-red-100 text-red-800 border-red-200';
            case 'late': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Attendance</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
                    <p className="text-gray-500 text-sm">Total Days</p>
                    <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
                    <p className="text-gray-500 text-sm">Present</p>
                    <p className="text-2xl font-bold text-green-600">{stats.present}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
                    <p className="text-gray-500 text-sm">Absent</p>
                    <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-yellow-500">
                    <p className="text-gray-500 text-sm">Late</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Day</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {loading ? (
                            <tr><td colSpan={3} className="px-6 py-4 text-center">Loading...</td></tr>
                        ) : records.length === 0 ? (
                            <tr><td colSpan={3} className="px-6 py-4 text-center text-gray-500">No attendance records found.</td></tr>
                        ) : (
                            records.map(r => (
                                <tr key={r._id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{format(new Date(r.date), "PPP")}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{format(new Date(r.date), "EEEE")}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <span className={clsx("px-2 py-1 text-xs font-medium rounded-full border", getStatusColor(r.status))}>
                                            {r.status.toUpperCase()}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
