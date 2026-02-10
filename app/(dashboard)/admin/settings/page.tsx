"use client";

import { useSession } from "next-auth/react";

export default function SettingsPage() {
    const { data: session } = useSession();

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Settings</h1>

            <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Profile Information</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-500">Username</label>
                        <div className="mt-1 p-2 bg-gray-50 rounded-md text-gray-900">{session?.user?.username || session?.user?.name}</div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-500">Role</label>
                        <div className="mt-1 p-2 bg-gray-50 rounded-md text-gray-900 capitalize">{session?.user?.role}</div>
                    </div>
                    {/* Add Password Change Form Here */}
                    <div className="pt-6 border-t">
                        <h3 className="text-lg font-medium text-gray-800 mb-4">Change Password</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Current Password</label>
                                <input type="password" class="mt-1 block w-full rounded-md border border-gray-300 p-2" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">New Password</label>
                                <input type="password" class="mt-1 block w-full rounded-md border border-gray-300 p-2" />
                            </div>
                            <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Update Password</button>
                            <p className="text-xs text-gray-500 mt-2">Password change functionality not implemented in demo.</p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
