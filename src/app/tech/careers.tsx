"use client";

import { ArrowRight } from "lucide-react";

export default function CareersSection() {
    const jobs = [
        {
            title: "Senior DevOps Engineer",
            description:
                "Build and maintain CI/CD pipelines, observability stacks, and cloud infrastructure for enterprise clients.",
            tags: ["AWS/GCP/Azure", "Kubernetes", "Terraform", "Remote"],
        },
        {
            title: "Full-Stack Engineer (Data Platforms)",
            description:
                "Design and implement data pipelines, APIs, and analytics interfaces for AI/ML workloads.",
            tags: ["Python", "React", "PostgreSQL", "Remote"],
        },
    ];

    return (
        <section id="careers" className="w-full bg-white py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">
                        Join Our Team
                    </h2>
                    <p className="mt-4 text-gray-600">
                        We&apos;re building a team of engineers who care about craft, outcomes, and continuous learning.
                        Remote-first, competitive compensation, and real technical challenges.
                    </p>
                </div>

                <div className="mt-12 grid md:grid-cols-2 gap-8">
                    {jobs.map((job, index) => (
                        <article
                            key={index}
                            className="p-6 rounded-xl border-1 border-grey-50 bg-gradient-to-br from-white to-white relative overflow-hidden group hover:shadow-2xl transition-all"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#0A84FF] to-[#1DA1F2] opacity-0 group-hover:opacity-100 transition-opacity rounded-xl -z-10"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                                <p className="mt-3 text-gray-600 flex-1">{job.description}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {job.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-[#0A84FF]/20 to-[#1DA1F2]/20 text-[#0A84FF]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href="mailto:ilhaan@prismbd.net"
                                    className="mt-6 inline-flex items-center text-[#0A84FF] hover:text-[#1DA1F2] font-medium transition-colors"
                                >
                                    Apply Now
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
