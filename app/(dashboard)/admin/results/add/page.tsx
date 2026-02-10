"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Plus, Trash } from "lucide-react";

export default function AddResultPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [classes, setClasses] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);

    const { register, control, handleSubmit, watch } = useForm({
        defaultValues: {
            examType: "",
            classId: "",
            studentId: "",
            subjects: [{ subject: "", marks: 0, total: 100 }],
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "subjects",
    });

    const selectedClass = watch("classId");

    useEffect(() => {
        fetchClasses();
    }, []);

    useEffect(() => {
        if (selectedClass) {
            fetchStudents(selectedClass);
        } else {
            setStudents([]);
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
        if (Array.isArray(data)) setStudents(data);
    };

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const res = await fetch("/api/results", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to upload result");

            toast.success("Result uploaded successfully");
            router.push("/admin"); // Redirect to admin home or results list
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Upload Result</h1>
            <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Exam Type</label>
                            <input
                                {...register("examType", { required: true })}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                placeholder="e.g. Midterm 2024"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Class</label>
                            <select
                                {...register("classId", { required: true })}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                            >
                                <option value="">Select Class</option>
                                {classes.map((cls) => (
                                    <option key={cls._id} value={cls._id}>{cls.name} ({cls.section})</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Student</label>
                            <select
                                {...register("studentId", { required: true })}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                                disabled={!selectedClass}
                            >
                                <option value="">Select Student</option>
                                {students.map((std) => (
                                    <option key={std._id} value={std._id}>{std.name} ({std.rollNumber})</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Subjects & Marks</h3>
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex gap-4 mb-4 items-end">
                                <div className="flex-1">
                                    <label className="block text-xs text-gray-500 mb-1">Subject</label>
                                    <input
                                        {...register(`subjects.${index}.subject` as const, { required: true })}
                                        className="block w-full rounded-md border border-gray-300 p-2"
                                        placeholder="e.g. Math"
                                    />
                                </div>
                                <div className="w-24">
                                    <label className="block text-xs text-gray-500 mb-1">Marks</label>
                                    <input
                                        type="number"
                                        {...register(`subjects.${index}.marks` as const, { required: true })}
                                        className="block w-full rounded-md border border-gray-300 p-2"
                                    />
                                </div>
                                <div className="w-24">
                                    <label className="block text-xs text-gray-500 mb-1">Total</label>
                                    <input
                                        type="number"
                                        {...register(`subjects.${index}.total` as const, { required: true })}
                                        className="block w-full rounded-md border border-gray-300 p-2"
                                    />
                                </div>
                                <button type="button" onClick={() => remove(index)} className="p-2 text-red-500 hover:text-red-700 mb-0.5">
                                    <Trash className="h-5 w-5" />
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => append({ subject: "", marks: 0, total: 100 })}
                            className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                            <Plus className="h-4 w-4 mr-1" /> Add Subject
                        </button>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                        >
                            {loading ? "Uploading..." : "Upload Result"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
