"use client";

// React
import React from "react";

// Icons
import {
    UploadCloud,
    Share2,
    TrendingUp
} from "lucide-react";


export default function ItSolution() {
    return (
        <section id="solutions" className="w-full bg-gray-50 py-24 md:py-32 p-[1.5rem]]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">Common problems we solve</h2>
                    <p className="mt-4 text-gray-600">We focus on outcomes—here&apos;s what we&apos;ve delivered for clients.</p>
                </div>
                <div className="mt-12 space-y-12">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold text-[#0B0E11]">Unreliable deployments</h3>
                            <p className="mt-4 text-gray-600">Our team spends more time fixing deployments than building features.</p>
                            <ul className="mt-6 space-y-2">
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Deployment failures reduced by 70%</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Rollback times under 2 minutes</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Automated testing coverage {'>'}80%</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                            <div className="w-14 h-14 rounded-lg bg-blue-50 flex items-center justify-center mb-4 text-[#0A84FF] hover:scale-110 transition-transform duration-300">
                                <UploadCloud size={24} />
                            </div>
                            <h4 className="text-lg font-medium">Our approach</h4>
                            <p className="mt-2 text-gray-600">We implement canary deployments, automated rollbacks, and comprehensive test suites with metrics that matter.</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold text-[#0B0E11]">Data silos</h3>
                            <p className="mt-4 text-gray-600">Our teams can&apos;t access the data they need without engineering support.</p>
                            <ul className="mt-6 space-y-2">
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Data access latency reduced by 65%</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Self-service analytics enabled</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Cross-team collaboration improved</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                            <div className="w-14 h-14 rounded-lg bg-blue-50 flex items-center justify-center mb-4 text-[#0A84FF] hover:scale-110 transition-transform duration-300">
                                <Share2 size={24} />
                            </div>
                            <h4 className="text-lg font-medium">Our approach</h4>
                            <p className="mt-2 text-gray-600">We design data meshes with proper access controls, documentation, and tooling that empowers teams without compromising security.</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold text-[#0B0E11]">Scaling pains</h3>
                            <p className="mt-4 text-gray-600">Our system can&apos;t handle peak loads without manual intervention.</p>
                            <ul className="mt-6 space-y-2">
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Auto-scaling handles 5x traffic spikes</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">Infrastructure costs reduced by 38%</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-[#0A84FF] mr-2">✓</span>
                                    <span className="text-gray-700">99.95% uptime during peak events</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                            <div className="w-14 h-14 rounded-lg bg-blue-50 flex items-center justify-center mb-4 text-[#0A84FF] hover:scale-110 transition-transform duration-300">
                                <TrendingUp size={24} />
                            </div>
                            <h4 className="text-lg font-medium">Our approach</h4>
                            <p className="mt-2 text-gray-600">We implement horizontal scaling patterns, load testing regimens, and cost-optimized architectures that grow with your business.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};