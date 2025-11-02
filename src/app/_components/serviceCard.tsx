"use client";

// React
import { useState } from "react";

// Animation
import { motion } from "motion/react";

// Types
import { type LucideIcon } from "lucide-react";

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description:
    | string
    | {
        intro: string;
        points?: string[];
    };
    index: number;
}

export default function ServiceCard({ icon: Icon, title, description, index }: ServiceCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const springConfig = { type: "spring", stiffness: 500, damping: 15, duration: 0.15 };
    const fastTransition = { duration: 0.1 };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
        hover: {
            y: -8,
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            transition: springConfig
        }
    };

    const iconAnimationVariants = {
        normal: {
            scale: 1,
            rotate: 0,
            transition: springConfig
        },
        hover: {
            scale: 1.15,
            rotate: 5,
            transition: springConfig
        }
    };

    const descriptionVariants = {
        normal: {
            opacity: 0.9,
            transition: fastTransition
        },
        hover: {
            opacity: 1,
            transition: fastTransition
        }
    };

    return (
        <>
            <motion.div
                className="bg-white p-8 border border-gray-200 rounded-xl hover:shadow-lg hover:border-blue-600 transition-all duration-300 group overflow-hidden"
                initial="hidden"
                animate="visible"
                variants={cardVariants}
                transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >

                <div className="mb-6 relative z-10">
                    <motion.div
                        className="w-14 h-14 rounded-lg bg-blue-50 flex items-center justify-center mb-4 text-[#0A84FF] group-hover:scale-110 transition-transform duration-300"
                        animate={{
                            backgroundColor: isHovered ? "#006ef7" : "#EBF5FF",
                            color: isHovered ? "#ffffff" : "#006ef7"
                        }}
                        transition={fastTransition}
                    >
                        <motion.div
                            variants={iconAnimationVariants}
                        >
                            <Icon size={24} />
                        </motion.div>
                    </motion.div>
                </div>

                <motion.h3
                    className="text-2xl mb-3 text-gray-800 relative z-10 service-title font-semibold group-hover:text-[#0A84FF] transition-colors"
                    animate={{
                        x: isHovered ? 5 : 0,
                    }}
                    transition={springConfig}
                >
                    {title}
                </motion.h3>

                {typeof description === "string" ? (
                    <motion.p
                        className="text-gray-600 flex-grow relative z-10 font-normal text-justify"
                        variants={descriptionVariants}
                    >
                        {description}
                    </motion.p>
                ) : (
                    <div className="relative z-10">
                        <motion.p
                            className="text-gray-600 font-normal mb-2 text-justify"
                            variants={descriptionVariants}
                        >
                            {description.intro}
                        </motion.p>

                        {description.points && (
                            <motion.ul
                                className="list-disc list-inside text-gray-600 space-y-1 pl-2"
                                variants={descriptionVariants}
                            >
                                {description.points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </motion.ul>
                        )}
                    </div>
                )}
            </motion.div>
        </>
    );
}