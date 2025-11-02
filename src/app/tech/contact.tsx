"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
    return (
        <section id="contact" className="w-full bg-gray-50 py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">
                        Let&apos;s Talk
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Tell us about your project and we&apos;ll get back to you within 24 hours with a technical proposal.
                    </p>
                </div>

                <div className="mt-12 grid md:grid-cols-3 gap-8">
                    {/* Emails */}
                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition">
                        <div className="flex items-center justify-center w-16 h-16 bg-[#0A84FF] text-white rounded-full mx-auto">
                            <Mail size={24} />
                        </div>
                        <h3 className="text-xl font-semibold text-center mt-4">Email</h3>
                        <p className="text-center mt-2 text-gray-600 space-y-1">
                            <a href="mailto:Ilhaan@prismbd.net" className="text-[#0A84FF] hover:text-[#1DA1F2] block">
                                Ilhaan@prismbd.net
                            </a>
                            <a href="mailto:Sifat@prismbd.net" className="text-[#0A84FF] hover:text-[#1DA1F2] block">
                                Sifat@prismbd.net
                            </a>
                        </p>
                    </div>

                    {/* Phone */}
                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition">
                        <div className="flex items-center justify-center w-16 h-16 bg-[#0A84FF] text-white rounded-full mx-auto">
                            <Phone size={24} />
                        </div>
                        <h3 className="text-xl font-semibold text-center mt-4">Phone</h3>
                        <p className="text-center mt-2 text-gray-600 space-y-1">
                            <a href="tel:+8801713363842" className="text-[#0A84FF] hover:text-[#1DA1F2] block">
                                +8801713363842
                            </a>
                            <a href="tel:+19513138242" className="text-[#0A84FF] hover:text-[#1DA1F2] block">
                                +19513138242
                            </a>
                        </p>
                    </div>

                    {/* Location */}
                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition">
                        <div className="flex items-center justify-center w-16 h-16 bg-[#0A84FF] text-white rounded-full mx-auto">
                            <MapPin size={24} />
                        </div>
                        <h3 className="text-xl font-semibold text-center mt-4">Location</h3>
                        <p className="text-center mt-2 text-gray-600">Dhaka, Bangladesh</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

