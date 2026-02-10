"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    BookOpen,
    FileText,
    Calendar,
    Settings,
    LogOut,
    UserPlus,
} from "lucide-react";
import { signOut } from "next-auth/react";
import clsx from "clsx";

export default function Sidebar() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const role = session?.user?.role;

    const links = [
        {
            name: "Dashboard",
            href: `/${role}`, // /admin or /teacher or /student
            icon: LayoutDashboard,
            roles: ["admin", "teacher", "student"],
        },
        {
            name: "Users",
            href: "/admin/users",
            icon: Users,
            roles: ["admin"],
        },
        {
            name: "Students",
            href: "/admin/students",
            icon: GraduationCap,
            roles: ["admin"],
        },
        {
            name: "Teachers",
            href: "/admin/teachers",
            icon: UserPlus,
            roles: ["admin"],
        },
        {
            name: "Classes",
            href: role === "admin" ? "/admin/classes" : "/teacher/classes",
            icon: BookOpen,
            roles: ["admin", "teacher"],
        },
        {
            name: "Attendance",
            href: role === "student" ? "/student/attendance" : "/teacher/attendance",
            icon: Calendar,
            roles: ["teacher", "student", "admin"],
        },
        {
            name: "Notices",
            href: "/notices", // Shared or role specific? Let's keep it generic or role specific
            icon: FileText,
            roles: ["admin", "teacher", "student"], // Everyone sees notices
        },
        {
            name: "Results",
            href: role === "student" ? "/student/results" : "/teacher/results",
            icon: FileText,
            roles: ["teacher", "student", "admin"],
        },
    ];

    const filteredLinks = links.filter((link) => link.roles.includes(role || ""));

    return (
        <div className="flex flex-col w-64 bg-gray-900 text-white h-full">
            <div className="flex items-center justify-center h-20 shadow-md">
                <h1 className="text-2xl font-bold text-blue-400">EduManage</h1>
            </div>
            <div className="flex-1 flex flex-col overflow-y-auto">
                <nav className="flex-1 px-2 py-4 space-y-2">
                    {filteredLinks.map((link) => {
                        const LinkIcon = link.icon;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx(
                                    "flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors",
                                    pathname === link.href
                                        ? "bg-blue-600 text-white"
                                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                )}
                            >
                                <LinkIcon className="mr-3 h-5 w-5" />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t border-gray-800">
                    <div className="flex items-center mb-4">
                        <div className="ml-3">
                            <p className="text-sm font-medium text-white">{session?.user?.name || session?.user?.email}</p>
                            <p className="text-xs text-gray-400 capitalize">{role}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-400 hover:bg-gray-800 rounded-md transition-colors"
                    >
                        <LogOut className="mr-3 h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}
