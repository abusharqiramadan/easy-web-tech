"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb } from 'lucide-react';
import Image from 'next/image';

// Static Imports for optimized performance and blur placeholders
import JusTechHero from "@/lib/images/jus-tech-hero.png";
import LivingStoneHomesHero from "@/lib/images/living-stone-homes-hero.png";
import InspectUsHero from "@/lib/images/inspect-us-hero.png";

const concepts = [
    {
        title: "JusTech Inspections",
        niche: "Forensic/Tactical Home Inspection",
        focus: "Forensic Rebrand Concept",
        image: JusTechHero, // Using imported object
        glow: "rgba(255, 0, 60, 0.4)" // Justech Crimson
    },
    {
        title: "Livingstone Home",
        niche: "Heritage/Organic Stewardship",
        focus: "Stewardship Legacy Prototype",
        image: LivingStoneHomesHero, // Using imported object
        glow: "rgba(176, 125, 98, 0.5)" // Livingstone Cedar
    },
    {
        title: "InspecUs",
        niche: "Community Modern Assessors",
        focus: "Automation Pilot Mockup",
        image: InspectUsHero, // Using imported object
        glow: "rgba(93, 214, 60, 0.5)" // EasyWebTech Green
    }
];

export default function AgencyGallery() {
    return (
        <section className="relative py-32 bg-[#011627] overflow-hidden" id="collection">
            {/* Ambient background grid - kept at very low opacity for texture */}
            <div className="absolute inset-0 opacity-[0.015] bg-[url('/grid.svg')] bg-center bg-fixed pointer-events-none" />

            {/* Ambient Gathers: Mimicking the established UI screenshot theme */}
            <div aria-hidden className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] rounded-full opacity-30 blur-3xl pointer-events-none"
                style={{ background: `radial-gradient(circle, rgba(26,58,143,0.3) 0%, transparent 70%)` }}
            />
            <div aria-hidden className="absolute -bottom-[10%] -right-[10%] w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: `radial-gradient(circle, rgba(0,168,150,0.25) 0%, transparent 70%)` }}
            />

            <div className="max-w-7xl mx-auto px-8 relative z-10">

                <div className="text-center mb-24 max-w-xl mx-auto">
                    {/* The agency branding badge */}
                    <div className="inline-flex items-center gap-2 bg-[#5DD63C]/10 border border-[#5DD63C]/30 rounded-full px-4 py-1.5 mb-6 text-[#5DD63C] text-[11px] font-bold uppercase tracking-[0.15em]">
                        <Lightbulb size={12} fill="#5DD63C" />
                        Strategic Concepts
                    </div>

                    <h2 className="text-white text-5xl font-extrabold tracking-tighter leading-tight mb-6">
                        Identity Engineering. <br /> Niche Specialization.
                    </h2>
                    <p className="text-white/60 text-base leading-relaxed">
                        A specialized foundry for engineering high-performance digital identities. Explore core branding prototypes developed for the Alberta residential market.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {concepts.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }}
                            whileHover={{ y: -10 }}
                            className="group relative cursor-pointer"
                        >
                            {/* The Card: Deep blue backdrop with subtle border */}
                            <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-[#001D3D]/60 backdrop-blur-sm border border-white/5 p-4 flex flex-col justify-end transition-all group-hover:border-white/20">

                                {/* Image Container */}
                                <div className="absolute inset-4 rounded-[4px] bg-white/5 group-hover:bg-transparent overflow-hidden">
                                    <div className="w-full h-full relative opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                                        <Image
                                            src={item.image}
                                            alt={`${item.title} branding concept`}
                                            fill
                                            placeholder="blur"
                                            className="object-cover object-top p-1 rounded-[4px]"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            priority={i === 0}
                                        />

                                        {/* Strategic overlay for depth */}
                                        <div className="absolute inset-0 bg-[#1A3A8F]/5 mix-blend-overlay pointer-events-none" />
                                    </div>

                                    {/* Interactive Glow Overlay */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                        style={{ background: `radial-gradient(circle at center, ${item.glow} 0%, transparent 80%)` }}
                                    />
                                </div>

                                {/* Focus Label: Floating Target Badge */}
                                <div className="absolute top-8 left-8 flex items-center gap-2 bg-[#011627]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 shadow-xl">
                                    <Target size={11} className="text-white/40" />
                                    <span className="text-white/50 text-[9px] font-bold uppercase tracking-[0.2em]">{item.focus}</span>
                                </div>
                            </div>

                            {/* Technical Metadata block */}
                            <div className="mt-8 px-2 flex justify-between items-end gap-6">
                                <div>
                                    <h4 className="text-white font-extrabold text-lg tracking-tight mb-1 leading-none transition-colors group-hover:text-[#5DD63C]">
                                        {item.title}
                                    </h4>
                                    <p className="text-white/50 text-xs font-medium tracking-tight uppercase leading-relaxed max-w-[180px]">
                                        {item.niche}
                                    </p>
                                </div>

                                {/* Identity Color Indicator */}
                                <div 
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
                                    style={{ backgroundColor: item.glow.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)?.slice(1).join(',') ? `rgb(${item.glow.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)?.slice(1).join(',')})` : '#fff' }} 
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}