"use client";

import { Database, Settings, PackageCheck, PlayCircle, TrendingUp } from "lucide-react";

export default function ProcessSection() {
    const steps = [
        {
            icon: <Database size={24} />,
            title: "Discover",
            description: "Requirements gathering and technical feasibility",
        },
        {
            icon: <Settings size={24} />,
            title: "Design",
            description: "Architecture diagrams and implementation plan",
        },
        {
            icon: <PackageCheck size={24} />,
            title: "Build",
            description: "Iterative development with weekly demos",
        },
        {
            icon: <PlayCircle size={24} />,
            title: "Operate",
            description: "Deploy, monitor, and support in production",
        },
        {
            icon: <TrendingUp size={24} />,
            title: "Optimize",
            description: "Continuous improvement and cost optimization",
        },
    ];

    return (
        <section id="process" className="w-full bg-white py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">
                        Our Process
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Clear phases with predictable timelines and deliverables.
                    </p>
                </div>

                <div className="mt-16 relative">
                    <div className="flex flex-col md:flex-row justify-between items-center relative z-10 space-y-12 md:space-y-0">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center relative">
                                {/* Icon */}
                                <div className="bg-[#0A84FF] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform transition-transform hover:scale-110 z-10">
                                    {step.icon}
                                </div>

                                {/* Step content */}
                                <h3 className="mt-4 font-semibold text-lg">{step.title}</h3>
                                <p className="mt-2 text-gray-600 max-w-xs">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 max-w-2xl mx-auto text-center">
                    <p className="text-gray-600">
                        Typical projects go from kickoff to production in 8–12 weeks. You&apos;ll
                        receive architecture diagrams, deployment runbooks, and full
                        documentation as standard deliverables.
                    </p>
                </div>
            </div>
        </section>
    );
}
