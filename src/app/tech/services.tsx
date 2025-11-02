"use client";

// React
import React, { useRef } from "react";

// Animation
import { motion, useInView } from "motion/react";

// Icons
import {
    Cloud,
    Activity,
    Database,
    Cpu,
    ShoppingCart,
    Layers,
    Globe,
    Smartphone,
    Link,
    Code,
    Monitor,
    Radio
} from "lucide-react";

// Components
import ServiceCard from "../_components/serviceCard";

export default function ItService() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.1 });

    const titleVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8 }
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const services = [
        {
            icon: Cloud,
            title: "Cloud (AWS · GCP · Azure)",
            description: {
                intro: "Migrate, modernize, and optimize for cost and resilience.",
                points: [
                    "Landing zones & IAM",
                    "Kubernetes & serverless",
                    "Cost governance & FinOps",
                ],
            },
        },
        {
            icon: Activity,
            title: "DevOps & SRE",
            description: {
                intro: "Pipelines, observability, autoscaling, and 24/7 reliability practices.",
                points: [
                    "CI/CD pipelines",
                    "Monitoring & alerting",
                    "Incident management",
                ],
            },
        },
        {
            icon: Database,
            title: "Database Management",
            description: {
                intro: "Schema design, performance tuning, HA/DR, and data governance.",
                points: [
                    "PostgreSQL & MySQL",
                    "Query optimization",
                    "Backup strategies",
                ],
            },
        },
        {
            icon: Cpu,
            title: "Data Generation for AI",
            description: {
                intro: "Synthetic data pipelines, labeling workflows, and model evaluation harnesses.",
                points: [
                    "Custom synthetic data",
                    "Annotation pipelines",
                    "Model testing frameworks",
                ],
            },
        },
        {
            icon: ShoppingCart,
            title: "POS Systems",
            description: {
                intro: "Secure, offline-capable POS with real-time inventory and analytics.",
                points: [
                    "Custom checkout flows",
                    "Inventory management",
                    "Offline-first design",
                ],
            },
        },
        {
            icon: Layers,
            title: "Enterprise Delivery",
            description: {
                intro: "From monoliths to microservices with strong contracts and SLAs.",
                points: [
                    "Architecture reviews",
                    "Legacy modernization",
                    "Compliance-ready code",
                ],
            },
        },
        {
            icon: Globe,
            title: "Web Applications",
            description: {
                intro: "Full-stack web apps with modern frameworks and responsive design.",
                points: [
                    "Progressive web apps (PWA)",
                    "SaaS platforms",
                    "E-commerce solutions",
                ],
            },
        },
        {
            icon: Smartphone,
            title: "Mobile Applications",
            description: {
                intro: "Native and cross-platform mobile apps for iOS and Android.",
                points: [
                    "React Native & Flutter",
                    "Native iOS & Android",
                    "App store deployment",
                ],
            },
        },
        {
            icon: Link,
            title: "API & Integration",
            description: {
                intro: "RESTful APIs, GraphQL, and seamless third-party integrations.",
                points: [
                    "API design & development",
                    "Webhook integrations",
                    "API documentation",
                ],
            },
        },
        {
            icon: Code,
            title: "Custom Software",
            description: {
                intro: "Tailored solutions for unique business needs and workflows.",
                points: [
                    "CRM & ERP systems",
                    "Workflow automation",
                    "Business intelligence",
                ],
            },
        },
        {
            icon: Monitor,
            title: "Desktop Applications",
            description: {
                intro: "Cross-platform desktop software for Windows, Mac, and Linux.",
                points: [
                    "Electron & Tauri apps",
                    "Native desktop apps",
                    "Auto-update systems",
                ],
            },
        },
        {
            icon: Radio,
            title: "IoT & Embedded Systems",
            description: {
                intro: "Smart device solutions with edge computing and real-time data processing.",
                points: [
                    "Sensor networks & edge AI",
                    "Industrial automation",
                    "Smart home integration",
                ],
            },
        }
    ];

    return (
        <>
            <section
                id="services"
                ref={ref}
                className="w-full bg-white py-24 md:py-32 overflow-hidden p-[1.5rem]"
            >

                <div className="flex min-h-screen items-center justify-center text-white">
                    <div className="container mx-auto px-4 md:px-8 relative">
                        <div className="text-center max-w-3xl mx-auto">
                            <motion.div
                                className="text-3xl md:text-4xl font-bold"
                                variants={titleVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                            >
                                <h2 className="text-4xl md:text-4xl lg:text-5xl font-bold mb-6">
                                    <motion.span
                                        className="mt-4 text-black"
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                                        transition={{ delay: 0.5, duration: 0.6 }}
                                    >
                                        What we do
                                    </motion.span>
                                </h2>
                            </motion.div>
                            <motion.div
                                className="mb-16 md:mb-24 text-center"
                                variants={titleVariants}
                                initial="hidden"
                                animate={isInView ? "visible" : "hidden"}
                            >
                                <p className="text-4md md:text-4md lg:text-5md font-bold mb-6">
                                    <motion.span
                                        className="text-gray-600"
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                                        transition={{ delay: 0.5, duration: 0.6 }}
                                    >
                                        From cloud architecture to POS rollouts, Prism Venture ships reliable software at speed.
                                    </motion.span>
                                </p>
                            </motion.div>
                        </div>

                        <motion.div
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            variants={containerVariants}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                        >
                            {services.map((service, index) => (
                                <ServiceCard
                                    key={index}
                                    icon={service.icon}
                                    title={service.title}
                                    description={service.description}
                                    index={index}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
