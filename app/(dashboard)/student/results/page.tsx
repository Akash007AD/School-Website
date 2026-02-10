"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

interface Subject {
    subject: string;
    marks: number;
    total: number;
}

interface Result {
    _id: string;
    examType: string;
    class: { name: string; section: string };
    subjects: Subject[];
    totalMarks: number;
    percentage: number;
    date: string;
}

export default function StudentResultsPage() {
    const [results, setResults] = useState<Result[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchResults();
    }, []);

    const fetchResults = async () => {
        try {
            const res = await fetch("/api/results");
            const data = await res.json();
            if (Array.isArray(data)) setResults(data);
        } catch (error) {
            console.error("Failed to fetch results");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Results</h1>

            {loading ? (
                <p>Loading...</p>
            ) : results.length === 0 ? (
                <p className="text-gray-500">No results found.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {results.map((result) => (
                        <div key={result._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="bg-blue-600 px-6 py-4">
                                <div className="flex justify-between text-white align-center">
                                    <h3 className="font-bold text-lg">{result.examType}</h3>
                                    <span className="text-sm opacity-90">{format(new Date(result.date), "MMM yyyy")}</span>
                                </div>
                                <p className="text-blue-100 text-sm">{result.class.name} ({result.class.section})</p>
                            </div>
                            <div className="p-6">
                                <table className="min-w-full mb-4">
                                    <thead>
                                        <tr className="text-left text-xs font-medium text-gray-500 uppercase">
                                            <th className="pb-2">Subject</th>
                                            <th className="pb-2 text-right">Marks</th>
                                            <th className="pb-2 text-right">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {result.subjects.map((subj, idx) => (
                                            <tr key={idx}>
                                                <td className="py-2 text-sm text-gray-800">{subj.subject}</td>
                                                <td className="py-2 text-right text-sm font-medium">{subj.marks}</td>
                                                <td className="py-2 text-right text-sm text-gray-500">{subj.total}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="flex justify-between items-center border-t pt-4">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">Total</p>
                                        <p className="font-bold text-gray-800">{result.totalMarks}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase">Percentage</p>
                                        <p className="font-bold text-blue-600 text-lg">{result.percentage.toFixed(2)}%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
