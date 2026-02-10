"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Bell, Paperclip } from "lucide-react";

interface Notice {
    _id: string;
    title: string;
    content: string;
    date: string;
    postedBy: { username: string };
    audience: string;
}

export default function NoticesPage() {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await fetch("/api/notices");
            const data = await res.json();
            if (Array.isArray(data)) setNotices(data);
        } catch (error) {
            console.error("Failed to fetch notices", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Notices & Announcements</h1>

            {loading ? (
                <p>Loading notices...</p>
            ) : notices.length === 0 ? (
                <div className="bg-white p-6 rounded-lg shadow text-center text-gray-500">
                    No notices found.
                </div>
            ) : (
                <div className="space-y-4">
                    {notices.map((notice) => (
                        <div key={notice._id} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                    <Bell className="h-5 w-5 text-blue-500" />
                                    {notice.title}
                                </h3>
                                <span className="text-sm text-gray-500">
                                    {format(new Date(notice.date), "PPP")}
                                </span>
                            </div>
                            <p className="text-gray-600 mb-4 whitespace-pre-wrap">{notice.content}</p>
                            <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-4">
                                <span>Posted by: <span className="font-medium text-gray-700">{notice.postedBy?.username || "Admin"}</span></span>
                                <span className="bg-gray-100 px-2 py-1 rounded capitalize">Audience: {notice.audience}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
