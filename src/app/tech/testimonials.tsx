"use client";

import { Star } from "lucide-react";

export default function TestimonialsSection() {
    const testimonials = [
        {
            quote: 'Prism cut our deployment time from hours to minutes. Their DevOps transformation gave our team back 20 hours a week.',
            name: 'Anam Ahmed',
            title: 'VP Engineering, Zelf',
        },
        {
            quote: 'They migrated our entire infrastructure to AWS with zero downtime. We saved 40% on cloud costs in the first quarter.',
            name: 'Justin Brook',
            title: 'CTO, Therap Services LLC',
        },
        {
            quote: 'The POS system they built handles our Black Friday traffic without breaking a sweat. Real engineering, real results.',
            name: 'Rahiee Noor Islam',
            title: 'CEO, ZeroxaDT',
        },
    ];

    const stars = Array.from({ length: 5 });

    return (
        <section id="testimonials" className="w-full bg-gray-50 py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">
                        What Clients Say
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Outcomes speak louder than promises.
                    </p>
                </div>

                <div className="mt-12 grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <article
                            key={index}
                            className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition"
                        >
                            <div className="text-[#0A84FF] mb-4 flex space-x-1">
                                {stars.map((_, i) => (
                                    <Star
                                        key={i}
                                        size={24}
                                        className="text-[#0A84FF]"
                                        fill="#0A84FF"
                                        stroke="#0A84FF"
                                    />
                                ))}
                            </div>
                            <p className="text-gray-700">{testimonial.quote}</p>
                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <p className="font-medium">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.title}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
