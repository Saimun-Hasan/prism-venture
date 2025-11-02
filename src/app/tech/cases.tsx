"use client";

import { Briefcase, Database, Cpu } from "lucide-react";

export default function CaseStudies() {
    const cases = [
        {
            industry: "Retail",
            title: "Global POS System",
            description: "Offline-capable POS for 500+ stores with real-time sync when online.",
            icon: <Briefcase className="w-12 h-12 text-gray-400" />,
            metrics: [
                { label: "Impact", value: "+48% throughput" },
                { label: "Uptime", value: "99.98%" },
            ],
        },
        {
            industry: "Healthcare",
            title: "Patient Data Platform",
            description: "HIPAA-compliant data lake for 2M+ patient records with real-time analytics.",
            icon: <Database className="w-12 h-12 text-gray-400" />,
            metrics: [
                { label: "Query time", value: "↓82%" },
                { label: "Storage cost", value: "↓65%" },
            ],
        },
        {
            industry: "AI Startup",
            title: "ML Training Pipeline",
            description: "Scalable data generation and training system for computer vision models.",
            icon: <Cpu className="w-12 h-12 text-gray-400" />,
            metrics: [
                { label: "Training time", value: "↓70%" },
                { label: "Cost/model", value: "↓58%" },
            ],
        },
    ];

    return (
        <section id="cases" className="w-full bg-white py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">Case Studies</h2>
                    <p className="mt-4 text-gray-600">Real problems solved with measurable impact.</p>
                </div>

                <div className="mt-12 grid md:grid-cols-3 gap-8">
                    {cases.map((c, idx) => (
                        <article
                            key={idx}
                            className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition"
                        >
                            <div className="h-48 bg-gray-200 flex items-center justify-center">
                                {c.icon}
                            </div>
                            <div className="p-6">
                                <span className="text-sm text-[#0A84FF] font-medium">{c.industry}</span>
                                <h3 className="text-xl font-semibold mt-2">{c.title}</h3>
                                <p className="mt-2 text-gray-600">{c.description}</p>
                                <div className="mt-6 pt-6 border-t border-gray-200">
                                    {c.metrics.map((m, i) => (
                                        <div key={i} className={`flex justify-between ${i !== 0 ? "mt-2" : ""}`}>
                                            <span className="text-sm text-gray-500">{m.label}</span>
                                            <span className="text-sm font-medium text-[#0A84FF]">{m.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
