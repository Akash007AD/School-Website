export default function AboutPage() {
    return (
        <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-12">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        About EduManage
                    </h1>
                    <p className="mt-4 text-xl text-gray-600">
                        A legacy of excellence, a future of innovation.
                    </p>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-blue-600 mb-4">
                            Our Mission
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            To provide a transformative educational experience that empowers
                            students to become critical thinkers, compassionate leaders, and
                            lifelong learners. We are dedicated to fostering an inclusive
                            environment where every student can thrive.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-blue-600 mb-4">
                            Our Vision
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            To be a globally recognized institution that sets the standard for
                            academic excellence and holistic development, preparing students to
                            make meaningful contributions to society.
                        </p>
                    </div>
                </div>

                {/* History */}
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Our History</h2>
                    <p className="text-gray-700 mb-4">
                        Founded in 2005, EduManage started with a humble vision: to make
                        quality education accessible to all. Over the past two decades, we
                        have grown from a small classroom into a sprawling campus with
                        state-of-the-art facilities.
                    </p>
                    <p className="text-gray-700">
                        Our journey is a testament to the dedication of our teachers, the
                        trust of our parents, and the hard work of our students. Today,
                        EduManage stands as a beacon of learning in the region.
                    </p>
                </div>

                {/* Principal's Message */}
                <div className="flex flex-col md:flex-row items-center bg-blue-700 text-white rounded-xl overflow-hidden shadow-lg">
                    <div className="p-8 md:w-2/3">
                        <h2 className="text-2xl font-bold mb-4">Principal's Message</h2>
                        <p className="italic text-blue-100 mb-4">
                            "Education is not just about filling a pail, but the lighting of a
                            fire. At EduManage, we strive to ignite that spark in every
                            student."
                        </p>
                        <p className="font-semibold">- Dr. Sarah Jenkins, Principal</p>
                    </div>
                    <div className="md:w-1/3 bg-blue-800 h-full min-h-[200px] flex items-center justify-center">
                        {/* Placeholder for Principal Image */}
                        <span className="text-blue-300 font-bold">Principal Image</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
