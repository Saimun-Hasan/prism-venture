import ItPageLayout from "./pageLayout";

import Script from "next/script";
import { type Metadata } from "next"

export const metadata: Metadata = {
    title: "Prism Venture | Cloud-Native Software Engineering",
    description:
        "We design, build, and operate robust cloud-native systems that scale with your business. Enterprise software, POS systems, and data solutions.",
};


export default function It() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Prism Venture",
        "url": "https://prismventure.net",
        "logo": "https://prismventure.net/prism-bd_logo.webp",
        /* "sameAs": [
            "https://linkedin.com/company/prismventure",
            "https://github.com/prismventure"
        ], */
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": "+19513138242",
                "contactType": "technical support",
                "email": "Ilhaan@prismbd.net",
                "areaServed": "Worldwide",
            },
            {
                "@type": "ContactPoint",
                "telephone": "+8801713363842",
                "contactType": "technical support",
                "email": "Sifat@prismbd.net",
                "areaServed": "Asia",
            }
        ],
        "knowsAbout": [
            "Cloud Computing",
            "DevOps",
            "Database Management",
            "Data Generation for AI",
            "Point of Sale Systems",
            "Enterprise Software",
            "API Platforms"
        ]
    };


    return (
        <>
            <ItPageLayout />

            <Script
                id="organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
        </>

    );
}