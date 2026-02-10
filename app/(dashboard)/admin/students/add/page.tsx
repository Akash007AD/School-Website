"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const studentSchema = z.object({
    name: z.string().min(1, "Name is required"),
    username: z.string().min(3, "Username must be at least 3 chars"),
    password: z.string().min(6, "Password must be at least 6 chars"),
    email: z.string().email("Invalid email").optional().or(z.literal("")),
    classId: z.string().min(1, "Class is required"),
    rollNumber: z.string().min(1, "Roll Number is required"),
    gender: z.enum(["male", "female", "other"]),
    guardianName: z.string().optional(),
    contact: z.string().optional(),
});

type FormData = z.infer<typeof studentSchema>;

export default function AddStudentPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [classes, setClasses] = useState<{ _id: string; name: string; section: string }[]>([]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(studentSchema),
        defaultValues: {
            gender: "male",
        }
    });

    useEffect(() => {
        fetchClasses();
    }, []);

    const fetchClasses = async () => {
        try {
            const res = await fetch("/api/classes");
            const data = await res.json();
            if (Array.isArray(data)) setClasses(data);
        } catch (error) {
            console.error("Failed to fetch classes");
        }
    };

    const onSubmit = async (data: FormData) => {
        setLoading(true);
        try {
            const res = await fetch("/api/students", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const json = await res.json();
            if (!res.ok) throw new Error(json.error);

            toast.success("Student added successfully");
            router.push("/admin/students");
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
                    href="/admin/students"
                    className="text-gray-500 hover:text-gray-700 flex items-center gap-2 mb-2"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Students
                </Link>
                <h1 className="text-2xl font-bold text-gray-800">Add New Student</h1>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                {...register("name")}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Roll Number</label>
                            <input
                                {...register("rollNumber")}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            />
                            {errors.rollNumber && <p className="text-red-500 text-sm">{errors.rollNumber.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Class</label>
                            <select
                                {...register("classId")}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            >
                                <option value="">Select Class</option>
                                {classes.map((cls) => (
                                    <option key={cls._id} value={cls._id}>
                                        {cls.name} ({cls.section})
                                    </option>
                                ))}
                            </select>
                            {errors.classId && <p className="text-red-500 text-sm">{errors.classId.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Gender</label>
                            <select
                                {...register("gender")}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            >
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Account Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Username</label>
                                <input
                                    {...register("username")}
                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                />
                                {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Password</label>
                                <input
                                    {...register("password")}
                                    type="password"
                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                />
                                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email (Optional)</label>
                                <input
                                    {...register("email")}
                                    type="email"
                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                />
                                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Contact Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Guardian Name</label>
                                <input
                                    {...register("guardianName")}
                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Emergency Contact</label>
                                <input
                                    {...register("contact")}
                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <Link
                            href="/admin/students"
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                        >
                            {loading ? "Saving..." : "Add Student"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
