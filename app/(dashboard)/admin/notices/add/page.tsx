"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddNoticePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { register, handleSubmit } = useForm();

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const res = await fetch("/api/notices", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to post notice");

            toast.success("Notice posted successfully");
            router.push("/notices");
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="mb-6">
                <Link
                    href="/notices"
                    className="text-gray-500 hover:text-gray-700 flex items-center gap-2 mb-2"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Notices
                </Link>
                <h1 className="text-2xl font-bold text-gray-800">Post New Notice</h1>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                            {...register("title", { required: true })}
                            className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            placeholder="e.g., School Holiday"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Content</label>
                        <textarea
                            {...register("content", { required: true })}
                            rows={5}
                            className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            placeholder="Detailed notice content..."
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Audience</label>
                        <select
                            {...register("audience")}
                            className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                        >
                            <option value="all">All (Students & Teachers)</option>
                            <option value="teachers">Teachers Only</option>
                            <option value="students">Students Only</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Link
                            href="/notices"
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                        >
                            {loading ? "Posting..." : "Post Notice"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
