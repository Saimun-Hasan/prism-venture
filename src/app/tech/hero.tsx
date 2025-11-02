// React
import React from "react";

import { CheckCircle } from "lucide-react";


export default function ItHero() {

    return (
        <>
            <section className="w-full relative bg-gradient-to-br from-[#0B0E11] via-gray-900 to-[#0B0E11] text-white py-24 overflow-hidden">
                {/* Animated background blobs */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-prism-blue rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
                    <div className="absolute top-40 right-10 w-72 h-72 bg-[#1DA1F2] rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in">
                            Cloud-native software, delivered.
                        </h1>
                        <p className="mt-6 text-xl text-gray-300 max-w-2xl animate-fade-in">
                            From architecture to on-call, we build reliable systems that let you ship faster and sleep better.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#contact"
                                className="bg-[#0A84FF] hover:bg-[#1DA1F2] text-white px-8 py-3 rounded-md font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1"
                            >
                                Book a Discovery Call
                            </a>
                            <a
                                href="#cases"
                                className="bg-white hover:bg-gray-100 text-[#0B0E11] px-8 py-3 rounded-md font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1"
                            >
                                See Case Studies
                            </a>
                        </div>

                        <div className="mt-12 flex gap-8 items-center">
                            <div className="flex items-center gap-2">
                                <CheckCircle size={20} className="text-[#0A84FF]" />
                                <span className="text-gray-400 font-medium">AWS Partner</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle size={20} className="text-[#0A84FF]" />
                                <span className="text-gray-400 font-medium">GCP Partner</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle size={20} className="text-[#0A84FF]" />
                                <span className="text-gray-400 font-medium">Azure Partner</span>
                            </div>
                        </div>

                        <div className="mt-6 text-gray-400 text-sm">
                            <p>
                                Our team has worked with leading AI companies, creating high-quality training datasets for fine-tuning large language models.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-15 bg-gradient-to-t from-white to-transparent"></div>
            </section>
        </>
    );
};