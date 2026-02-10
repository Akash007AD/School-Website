import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award, Calendar } from "lucide-react";

export default function HomePage() {
    return (
        <div className="bg-gray-50">
            {/* Hero Section */}
            <section className="relative bg-blue-700 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 bg-blue-900 opacity-50"></div>
                <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                        Welcome to <span className="text-yellow-400">EduManage</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mb-8">
                        Empowering students, inspiring teachers, and connecting parents through
                        innovative education management.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            href="/about"
                            className="px-8 py-3 bg-white text-blue-700 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition"
                        >
                            Learn More
                        </Link>
                        <Link
                            href="/classes"
                            className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-700 transition"
                        >
                            View Classes
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Why Choose Us?</h2>
                    <p className="mt-4 text-gray-600">
                        We provide top-tier facilities and a modern learning environment.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            icon: BookOpen,
                            title: "Quality Education",
                            desc: "Comprehensive curriculum designed for future success.",
                        },
                        {
                            icon: Users,
                            title: "Expert Teachers",
                            desc: "Experienced and dedicated faculty members.",
                        },
                        {
                            icon: Award,
                            title: "Student Achievements",
                            desc: "Celebrating excellence in academics and sports.",
                        },
                        {
                            icon: Calendar,
                            title: "Events & Activities",
                            desc: "Holistic development through extra-curriculars.",
                        },
                    ].map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col items-center text-center"
                        >
                            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="font-bold text-xl mb-2 text-gray-800">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-blue-600 py-16 text-white">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold mb-2">1,500+</div>
                        <div className="text-blue-200">Students</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">100+</div>
                        <div className="text-blue-200">Teachers</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">50+</div>
                        <div className="text-blue-200">Classes</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">20+</div>
                        <div className="text-blue-200">Years of Excellence</div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 text-center px-4">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Ready to join our community?
                </h2>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Enroll today and be a part of our journey towards educational excellence.
                </p>
                <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition shadow-lg"
                >
                    Contact Us <ArrowRight className="h-5 w-5" />
                </Link>
            </section>
        </div>
    );
}
