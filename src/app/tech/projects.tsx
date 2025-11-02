"use client";

import {
    TrendingUp,
    FileText,
    Zap,
    ShoppingBag,
    Video,
    ArrowRight,
    Github,
    Award,
    Check,
} from "lucide-react";

export default function ProjectsSection() {
    const projects = [
        {
            title: "Stock Trading Agent",
            description:
                "Automatic trading software using machine learning and reinforcement learning for stock market analysis.",
            icon: <TrendingUp className="w-6 h-6 text-[#0A84FF]" />,
            link: "https://github.com/niananto/Stock-Trader",
            tags: [
                { name: "Python", bg: "bg-blue-100", text: "text-blue-700" },
                { name: "ML", bg: "bg-green-100", text: "text-green-700" },
                { name: "FinRL", bg: "bg-purple-100", text: "text-purple-700" },
            ],
            cta: "View Project",
            ctaIcon: <ArrowRight className="ml-2 w-4 h-4" />,
            external: true,
        },
        {
            title: "Online News Scrapers",
            description:
                "Web scraping toolkit for extracting and processing news articles from multiple online sources.",
            icon: <FileText className="w-6 h-6 text-[#0A84FF]" />,
            link: "https://github.com/niananto/online-news-scrapers",
            tags: [
                { name: "Python", bg: "bg-blue-100", text: "text-blue-700" },
                { name: "Web Scraping", bg: "bg-yellow-100", text: "text-yellow-700" },
                { name: "Data Mining", bg: "bg-red-100", text: "text-red-700" },
            ],
            cta: "View Project",
            ctaIcon: <ArrowRight className="ml-2 w-4 h-4" />,
            external: true,
        },
        {
            title: "Affortable AI",
            description:
                "AI-powered platform making advanced machine learning accessible and affordable for businesses.",
            icon: <Zap className="w-6 h-6 text-[#0A84FF]" />,
            link: "https://affortable.ai/",
            tags: [
                { name: "AI Platform", bg: "bg-purple-100", text: "text-purple-700" },
                { name: "SaaS", bg: "bg-green-100", text: "text-green-700" },
                { name: "Production", bg: "bg-blue-100", text: "text-blue-700" },
            ],
            cta: "Visit Site",
            ctaIcon: <ArrowRight className="ml-2 w-4 h-4" />,
            external: true,
        },
        {
            title: "Wok and Fire",
            description:
                "Restaurant management and ordering system with real-time inventory tracking and analytics.",
            icon: <ShoppingBag className="w-6 h-6 text-[#0A84FF]" />,
            link: "https://github.com/sifat-hossain-niloy/Wok-and-Fire",
            tags: [
                { name: "Restaurant Tech", bg: "bg-orange-100", text: "text-orange-700" },
                { name: "Full Stack", bg: "bg-blue-100", text: "text-blue-700" },
                { name: "Real-time", bg: "bg-green-100", text: "text-green-700" },
            ],
            cta: "View Project",
            ctaIcon: <ArrowRight className="ml-2 w-4 h-4" />,
            external: true,
        },
        {
            title: "TikTok Scraper",
            description:
                "Social media data extraction tool for TikTok content analysis and trend monitoring.",
            icon: <Video className="w-6 h-6 text-[#0A84FF]" />,
            link: "https://github.com/sifat-hossain-niloy/Tiktok-Scraper",
            tags: [
                { name: "Python", bg: "bg-blue-100", text: "text-blue-700" },
                { name: "Social Media", bg: "bg-pink-100", text: "text-pink-700" },
                { name: "Analytics", bg: "bg-purple-100", text: "text-purple-700" },
            ],
            cta: "View Project",
            ctaIcon: <ArrowRight className="ml-2 w-4 h-4" />,
            external: true,
        },
    ];

    return (
        <section id="projects" className="w-full bg-white py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">Our Work</h2>
                    <p className="mt-4 text-gray-600">
                        Open-source projects and production systems built by our team.
                    </p>
                </div>

                <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <article
                            key={idx}
                            className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition group"
                        >
                            <div className="p-6">
                                <div className="flex items-start justify-between">
                                    <div className="w-12 h-12 bg-[#0A84FF]/10 rounded-lg flex items-center justify-center">
                                        {project.icon}
                                    </div>
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel={project.external ? "noopener noreferrer" : undefined}
                                        className="text-gray-400 hover:text-[#0A84FF] transition"
                                    >
                                        <Github className="w-5 h-5" />
                                    </a>
                                </div>

                                <h3 className="text-xl font-semibold mt-4">{project.title}</h3>
                                <p className="mt-2 text-gray-600 text-sm">{project.description}</p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className={`px-2 py-1 ${tag.bg} ${tag.text} text-xs rounded-full`}
                                        >
                                            {tag.name}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel={project.external ? "noopener noreferrer" : undefined}
                                    className="mt-6 inline-flex items-center text-[#0A84FF] hover:text-[#1DA1F2] font-medium text-sm group-hover:translate-x-1 transition-transform"
                                >
                                    {project.cta} {project.ctaIcon}
                                </a>
                            </div>
                        </article>
                    ))}

                    {/* AI Training Experience Card */}
                    <article className="bg-gradient-to-br from-[#0A84FF] to-[#1DA1F2] rounded-xl overflow-hidden border border-[#0A84FF] hover:shadow-lg transition group p-6 text-white">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                            <Award className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold">AI Training Data</h3>
                        <p className="mt-2 text-white/90 text-sm">
                            Our team has partnered with leading AI companies to create high-quality training datasets for fine-tuning large language models and machine learning systems.
                        </p>
                        <div className="mt-6 pt-6 border-t border-white/20">
                            <div className="flex items-center gap-2 text-sm">
                                <Check className="w-4 h-4" />
                                <span>Data Annotation & Labeling</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <Check className="w-4 h-4" />
                                <span>Model Evaluation & Testing</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm mt-2">
                                <Check className="w-4 h-4" />
                                <span>Synthetic Data Generation</span>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
