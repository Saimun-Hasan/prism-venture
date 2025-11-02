"use client";

// React
import React, { useState, useEffect } from "react";

// Components
import ItHero from "./hero";
/* import ItAbout from "./about"; */
import ItService from "./services";
import ItSolution from "./solution";
import CaseStudies from "./cases";
import ItProjects from "./projects";
import TechStack from "./techStack";
import ProcessSection from "./process";
import TestimonialsSection from "./testimonials";
import CareersSection from "./careers";
import ContactSection from "./contact";

//Lucide Icon
import { ArrowUp } from "lucide-react";


export default function ItPageLayout() {
    const [showGoToTop, setShowGoToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowGoToTop(true);
            } else {
                setShowGoToTop(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="min-h-screen">
            <ItHero />

            {/* <ItAbout yearsOfExperience={yearsOfExperience} imageSrc="/assets/img/about/it_about.webp" /> */}

            <ItService />

            <ItSolution />

            <CaseStudies />

            <ItProjects />

            <TechStack />

            <ProcessSection />

            <TestimonialsSection />

            <CareersSection />

            <ContactSection />

            {showGoToTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-5 right-5 z-50 bg-[#2b7fff] text-black p-4 rounded-full w-[50px] shadow-lg hover:bg-[#0065ff] transition"
                    aria-label="Go to top"
                >
                    <ArrowUp size={20} className="text-white justify-self-center" />
                </button>
            )}
        </div>
    );
}