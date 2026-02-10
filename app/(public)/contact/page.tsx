"use client";

import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
        alert("Message sent!"); // Replace with actual API call
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
                            Get in Touch
                        </h1>
                        <p className="text-lg text-gray-600">
                            Have questions? We'd love to hear from you. Reach out to our
                            admissions team or administration using the contact details below.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-blue-100 p-3 rounded-full">
                                <MapPin className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Address</h3>
                                <p className="text-gray-600">
                                    123 Education Lane, Knowledge City, ST 12345
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-blue-100 p-3 rounded-full">
                                <Phone className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Phone</h3>
                                <p className="text-gray-600">+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-blue-100 p-3 rounded-full">
                                <Mail className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Email</h3>
                                <p className="text-gray-600">admissions@edumanage.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center text-gray-500">
                        Map Component Placeholder
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Send us a Message
                    </h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Name
                            </label>
                            <input
                                {...register("name", { required: true })}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                                placeholder="Your Name"
                            />
                            {errors.name && (
                                <span className="text-red-500 text-sm">Name is required</span>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                {...register("email", { required: true })}
                                type="email"
                                className="mt-1 block w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                                placeholder="you@example.com"
                            />
                            {errors.email && (
                                <span className="text-red-500 text-sm">Email is required</span>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Message
                            </label>
                            <textarea
                                {...register("message", { required: true })}
                                rows={4}
                                className="mt-1 block w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:ring-blue-500"
                                placeholder="How can we help you?"
                            ></textarea>
                            {errors.message && (
                                <span className="text-red-500 text-sm">Message is required</span>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
