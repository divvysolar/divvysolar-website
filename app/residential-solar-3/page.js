'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Footer from '@/components/common/Footer';

// ─────────────────────────────────────────────────────────────────────────────
// RESIDENTIAL SOLAR EPC 3 — NORDIC FOREST LUXURY & WARM OFF-WHITE ARCHITECTURE
// Specially tailored for High-Converting Google & Meta Ads:
// - Deep Dark Forest Green Hero (#041B13 to #062319) with 3D volumetric lighting
// - Warm Off-White / Porcelain Ivory contrast (#FAF7F2, #FFFFFF)
// - Dynamic 3D CSS Keyframes (float, shimmer, 3D perspective tilt & depth cards)
// - 3-Step Solar Feasibility Lead Desk (#epc-form & #lead-form)
// - PM Surya Ghar 2026 Direct Bank DBT Slabs Breakdown (Compact Premium Cards)
// - Verified North India Homeowner Reviews & Testimonials Grid
// - Real Villa Transformations with Before vs After Bills
// ─────────────────────────────────────────────────────────────────────────────

const SUBSIDY_SLABS = [
    {
        capacity: '1 kW System',
        dbtSubsidy: '₹30,000',
        disbursalType: 'Direct DBT Bank Transfer',
        idealBill: '₹1,000 - ₹2,500 / month',
        monthlyGeneration: '120 - 150 Units',
        highlights: ['Best for 1-BHK / Studio', 'Approx. 100 sq. ft. Terrace', 'Net-Meter Approved'],
    },
    {
        capacity: '2 kW System',
        dbtSubsidy: '₹60,000',
        disbursalType: 'Direct DBT Bank Transfer',
        idealBill: '₹2,500 - ₹5,000 / month',
        monthlyGeneration: '240 - 300 Units',
        highlights: ['Best for 2-3 BHK Homes', 'Approx. 200 sq. ft. Terrace', 'Dual AC Day Load Displaced'],
    },
    {
        capacity: '3 kW to 10 kW',
        dbtSubsidy: '₹78,000 (Maximum)',
        disbursalType: 'Direct DBT Bank Transfer',
        idealBill: '₹5,000 - ₹25,000+ / month',
        monthlyGeneration: '360 - 1,200+ Units',
        popular: true,
        highlights: ['Highest Govt Subsidy Slab', 'Full Terrace Pergola Setup', 'EV & Heat Pump Ready'],
    },
];

const CUSTOMER_REVIEWS = [
    {
        name: 'Anjali Sharma',
        location: 'DLF Phase 2, Gurgaon',
        system: '10 kW Pergola Solar',
        dbtStatus: '₹78,000 DBT Credited · DHBVN',
        rating: 5,
        review: 'Living in a 500 sq. yd. villa with 4 ACs and an EV charger, our summer bills used to cross ₹22,000. Divvy designed a 7.5ft high pergola structure that created a cool shaded terrace lounge while reducing our bill to under ₹350. The engineering finish is outstanding.',
        savings: 'Save ₹2.6L / year',
    },
    {
        name: 'Col. Harpreet S. Brar (Retd.)',
        location: 'Sector 9, Chandigarh',
        system: '5 kW Glass Bifacial Canopy',
        dbtStatus: '₹78,000 DBT Credited · PSPCL',
        rating: 5,
        review: 'Completed the installation in 3 days with exceptional professionalism. The ₹78,000 central subsidy was credited straight to my SBI account in 26 days. Complete paperwork and net-metering was handled by Divvy without me visiting any office.',
        savings: 'Save ₹1.3L / year',
    },
    {
        name: 'Dr. Sandeep Narang',
        location: 'Sector 14, Hisar',
        system: '5 kW Elevated Terrace Setup',
        dbtStatus: '₹78,000 DBT Credited · DHBVN',
        rating: 5,
        review: 'Our priority was zero rooftop damage. Divvy used chemical anchors with zero roof punctures. Our terrace stays 4-5 degrees cooler in summer, and our electricity bill is virtually wiped out.',
        savings: 'Save ₹1.15L / year',
    },
    {
        name: 'Gaurav Aggarwal',
        location: 'Civil Lines, Ludhiana',
        system: '8 kW Villa Superstructure',
        dbtStatus: '₹78,000 DBT Credited · PSPCL',
        rating: 5,
        review: 'TopCon bifacial glass-to-glass panels generate solid power even on hazy winter mornings. The mobile IoT app gives live generation updates. Truly the most professional solar EPC company in North India.',
        savings: 'Save ₹2.1L / year',
    },
    {
        name: 'Rajesh Singhania',
        location: 'Sushant Lok 1, Gurgaon',
        system: '3 kW Standard High-Yield System',
        dbtStatus: '₹78,000 DBT Credited · DHBVN',
        rating: 5,
        review: 'Received exactly ₹78,000 DBT credit directly into our bank. The team handled the National Portal filing and net-meter change effortlessly. Honest, transparent and courteous engineers.',
        savings: 'Save ₹75,000 / year',
    },
    {
        name: 'Poonam & Ashish Sethi',
        location: 'Sector 70, Mohali',
        system: '3 kW Elevated Terrace Canopy',
        dbtStatus: '₹78,000 DBT Credited · PSPCL',
        rating: 5,
        review: 'The elevated structure looks like a modern architectural pergola. Neighbors in our society are already asking for Divvy’s contact after seeing our neat cable management and zero-compromise finish.',
        savings: 'Save ₹68,000 / year',
    },
];

const REAL_HOMES = [
    {
        owner: 'Sandeep & Meenakshi Narang',
        location: 'Sector 14, Hisar, Haryana',
        system: '5 kW Elevated Pergola Solar',
        beforeBill: '₹9,800 / mo',
        afterBill: '₹190 / mo',
        annualSavings: '₹1,15,000 / yr',
        subsidy: '₹78,000 Credited in 28 Days',
        image: '/resi2main.webp',
        testimonial: 'We did not want our beautiful terrace garden ruined by low-lying frames. Divvy engineered a 7.5ft high pergola structure that gives us shaded evening tea space and reduced our electric bill to practically zero.',
    },
    {
        owner: 'Col. Rajeshwar Singh (Retd.)',
        location: 'Sector 70, Mohali, Punjab',
        system: '3 kW Bifacial Rooftop Solar',
        beforeBill: '₹6,400 / mo',
        afterBill: '₹0 - ₹110 / mo',
        annualSavings: '₹75,500 / yr',
        subsidy: '₹78,000 Credited via DBT',
        image: '/resi1m.webp',
        testimonial: 'PSPCL net-metering was sanctioned and meter installed in less than a month. The central government subsidy of ₹78,000 was disbursed straight into my State Bank account. Zero hassles.',
    },
    {
        owner: 'Gautam Singhania',
        location: 'DLF Phase 4, Gurgaon, NCR',
        system: '10 kW Villa High-Rise Array',
        beforeBill: '₹24,500 / mo',
        afterBill: '₹420 / mo',
        annualSavings: '₹2,88,000 / yr',
        subsidy: '₹78,000 Credited via DBT',
        image: '/har1_main.webp',
        testimonial: 'Running 4 air conditioners, a water pump, and home office was costing over ₹2.8 lakhs yearly. With Divvy’s top-tier TopCon panels, our payback period is just under 3 years with accelerated tax benefits.',
    },
];

export default function ResidentialSolar3Page() {
    // Lead Form State
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        monthlyBill: '₹5,000 - ₹10,000 / mo',
        location: '',
        terraceType: 'Elevated Pergola (7.5ft)',
    });
    const [honeypot, setHoneypot] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [submittedLead, setSubmittedLead] = useState(null);
    const [showThankYouModal, setShowThankYouModal] = useState(false);

    const scrollToForm = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const el = document.getElementById('epc-form') || document.getElementById('lead-form');
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (honeypot) return;

        const cleanName = formData.name.trim();
        const cleanPhone = formData.phone.replace(/\D/g, '');

        if (!cleanName) {
            setErrorMsg('Please enter your full name.');
            return;
        }
        if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
            setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
            return;
        }
        if (!formData.location.trim()) {
            setErrorMsg('Please enter your city or locality.');
            return;
        }

        setSubmitting(true);
        try {
            const res = await fetch('/api/lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: cleanName,
                    phone: cleanPhone,
                    monthlyBill: formData.monthlyBill,
                    location: formData.location.trim(),
                    systemSize: `Residential 3 (Dark Forest Hero) - ${formData.terraceType}`,
                    landingPage: '/residential-solar-3',
                    honeypot,
                }),
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.error || 'Submission failed. Please call +91-9254986321.');
            }

            setSubmittedLead({
                name: cleanName,
                phone: cleanPhone,
                monthlyBill: formData.monthlyBill,
                location: formData.location.trim(),
                terraceType: formData.terraceType,
            });
            setShowThankYouModal(true);
            setFormData({
                name: '',
                phone: '',
                monthlyBill: '₹5,000 - ₹10,000 / mo',
                location: '',
                terraceType: 'Elevated Pergola (7.5ft)',
            });
            setSubmitting(false);
        } catch (err) {
            setErrorMsg(err.message || 'Unable to submit right now. Please call +91-9254986321.');
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#062319] selection:bg-[#E5A93C] selection:text-black antialiased font-sans">
            {/* Custom 3D Dynamic Animation Styles & Chatbot Hiding */}
            <style>{`
                #solarChatFloatingBtn, [data-solar-chatbot], .solar-chatbot-widget, #solar-chatbot { display: none !important; }

                /* 3D Dynamic Keyframes */
                @keyframes floatCard {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-6px) rotate(0.4deg); }
                }

                @keyframes shimmerGold {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }

                .animate-float-3d {
                    animation: floatCard 6s ease-in-out infinite;
                }

                .animate-gold-shimmer {
                    background: linear-gradient(90deg, #E5A93C 0%, #FFF2CC 50%, #E5A93C 100%);
                    background-size: 200% 100%;
                    animation: shimmerGold 3.5s linear infinite;
                }

                .hero-grid-pattern {
                    background-image: radial-gradient(rgba(250, 247, 242, 0.08) 1.2px, transparent 1.2px);
                    background-size: 32px 32px;
                }

                .perspective-container {
                    perspective: 1200px;
                }

                .card-3d-tilt {
                    transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s ease;
                    transform-style: preserve-3d;
                }
                .card-3d-tilt:hover {
                    transform: translateY(-5px);
                }
            `}</style>

            {/* ── TOP LUXURY ANNOUNCEMENT RIBBON ── */}
            <aside aria-label="Announcement" className="bg-[#03150F] text-[#FAF7F2] border-b border-[#0D3828] py-2.5 px-4 text-xs font-medium tracking-wide relative z-50">
                <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#E5A93C] text-[#062319] tracking-wider uppercase shadow-xs">
                            PM Surya Ghar 2026
                        </span>
                        <span className="text-[#EFE8DF] hidden sm:inline">
                            Direct Bank DBT Subsidy up to <strong>₹78,000</strong> · Complete DISCOM Net-Metering
                        </span>
                        <span className="text-[#EFE8DF] sm:hidden text-[11px]">
                            Up to <strong>₹78,000</strong> Direct DBT Subsidy
                        </span>
                    </div>
                    <div className="flex items-center gap-4 text-[11px] text-[#A3B8AD]">
                        <span className="hidden md:inline">● Verified ALMM EPC</span>
                        <span className="hidden md:inline">● DHBVN · UHBVN · PSPCL · BSES</span>
                        <a
                            href="tel:+919254986321"
                            className="font-extrabold text-[#E5A93C] hover:underline flex items-center gap-1.5"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
                            <span>Direct Desk: +91 92549-86321</span>
                        </a>
                    </div>
                </div>
            </aside>

            {/* ── MINIMALIST LUXURY HEADER (DARK FOREST THEME) ── */}
            <header className="sticky top-0 z-40 bg-[#062319]/95 backdrop-blur-md border-b border-[#0D3828] transition-all shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="relative w-40 sm:w-48 h-12 bg-white/95 rounded-xl px-2 py-1 shadow-sm border border-white/20">
                            <Image
                                src="/divvy_photo.png"
                                alt="Divvy Solar"
                                fill
                                priority
                                className="object-contain object-left p-1"
                                sizes="192px"
                            />
                        </div>
                        <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[#0D3828] text-[11px] font-semibold text-[#A3B8AD]">
                            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                            <span>Residential EPC & Pergola Architecture</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                        <a
                            href="tel:+919254986321"
                            className="hidden sm:flex flex-col items-end text-right mr-1"
                        >
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#A3B8AD]">Engineering Desk</span>
                            <span className="text-sm font-extrabold text-[#FAF7F2] hover:text-[#E5A93C] transition">+91 92549-86321</span>
                        </a>
                        <button
                            onClick={scrollToForm}
                            className="px-5 py-2.5 rounded-full bg-[#E5A93C] hover:bg-[#FBBF24] text-[#062319] text-xs sm:text-sm font-black tracking-tight shadow-[0_8px_20px_rgba(229,169,60,0.3)] hover:shadow-[0_12px_28px_rgba(229,169,60,0.5)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2 border border-[#F59E0B]"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#062319]"></span>
                            <span>Claim ₹78,000 Subsidy</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* ── HERO SECTION: DEEP DARK FOREST GREEN WITH 3D VOLUMETRIC LIGHTING ── */}
            <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 bg-gradient-to-b from-[#041B13] via-[#062319] to-[#0A2E20] text-[#FAF7F2] overflow-hidden border-b border-[#0D3828]">
                {/* 3D Geometric Radial Auras */}
                <div className="absolute top-0 right-1/4 w-[650px] h-[650px] bg-[#10B981]/15 rounded-full blur-[140px] pointer-events-none -z-0"></div>
                <div className="absolute bottom-10 left-10 w-[550px] h-[550px] bg-[#E5A93C]/12 rounded-full blur-[130px] pointer-events-none -z-0"></div>
                {/* Hero architectural grid texture */}
                <div className="absolute inset-0 hero-grid-pattern opacity-60 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
                        {/* Left Column: Bold Editorial Luxury Content */}
                        <div className="lg:col-span-7 space-y-6">
                            {/* 3D Pill Badge */}
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0D3828]/90 border border-[#164D3B] text-[#FAF7F2] text-xs font-bold tracking-wide shadow-lg backdrop-blur-md animate-float-3d">
                                <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]"></span>
                                <span className="text-[#C2D6CC]">Nordic Villa Solar Standard · 2026</span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#FAF7F2] leading-[1.12] tracking-tight">
                                Transform your terrace into an{' '}
                                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#E5A93C] underline decoration-[#E5A93C]/40 decoration-4 underline-offset-8">
                                    elevated solar lounge.
                                </span>{' '}
                                Save ₹1.8 Lakhs every year.
                            </h1>

                            <p className="text-base sm:text-lg text-[#C2D6CC] leading-relaxed max-w-2xl font-normal">
                                High-rise 7.5ft galvanized pergola structures elevate Tier-1 solar modules above head height. Protect your roof, retain 100% of your open rooftop space, and wipe out high DISCOM power tariffs under PM Surya Ghar DBT.
                            </p>

                            {/* 3 Core Trust Badges with 3D Depth */}
                            <div className="grid grid-cols-3 gap-2.5 pt-1">
                                <div className="p-2.5 sm:p-3 rounded-xl bg-[#0B2E21]/80 border border-[#144A36] shadow-sm backdrop-blur-md text-center sm:text-left transition-transform hover:-translate-y-1">
                                    <div className="text-base sm:text-xl font-black text-[#E5A93C] font-mono">₹78,000</div>
                                    <div className="text-[10px] text-[#A3B8AD] font-semibold mt-0.5">PM Surya Ghar DBT</div>
                                </div>
                                <div className="p-2.5 sm:p-3 rounded-xl bg-[#0B2E21]/80 border border-[#144A36] shadow-sm backdrop-blur-md text-center sm:text-left transition-transform hover:-translate-y-1">
                                    <div className="text-base sm:text-xl font-black text-[#FAF7F2]">7.5 Ft High</div>
                                    <div className="text-[10px] text-[#A3B8AD] font-semibold mt-0.5">Walkable Pergola</div>
                                </div>
                                <div className="p-2.5 sm:p-3 rounded-xl bg-[#0B2E21]/80 border border-[#144A36] shadow-sm backdrop-blur-md text-center sm:text-left transition-transform hover:-translate-y-1">
                                    <div className="text-base sm:text-xl font-black text-[#10B981]">25-Year</div>
                                    <div className="text-[10px] text-[#A3B8AD] font-semibold mt-0.5">Linear Warranty</div>
                                </div>
                            </div>

                            {/* Verified Homeowner 3D Capsule */}
                            <div className="p-2.5 sm:p-3 rounded-xl bg-[#08291E]/90 border border-[#144A36] shadow-md flex items-center justify-between gap-3 backdrop-blur-md">
                                <div className="flex items-center gap-2.5">
                                    <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/20 shadow-xs">
                                        <Image
                                            src="/resi2main.webp"
                                            alt="Hisar Villa Installation"
                                            fill
                                            className="object-cover"
                                            sizes="40px"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1 text-[#E5A93C] text-[11px] font-bold">
                                            <span>★★★★★</span>
                                            <span className="text-[#FAF7F2] text-[10px] ml-1">4.9/5 from 1,200+ Villas</span>
                                        </div>
                                        <p className="text-[11px] font-semibold text-[#EFE8DF] line-clamp-1 mt-0.5">
                                            &ldquo;Bill dropped from ₹9,800 to ₹190. Full terrace space intact!&rdquo;
                                        </p>
                                        <p className="text-[9px] text-[#A3B8AD]">Sector 14, Hisar (5 kW Elevated Setup)</p>
                                    </div>
                                </div>
                                <button
                                    onClick={scrollToForm}
                                    className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#E5A93C] hover:text-[#FAF7F2] transition shrink-0"
                                >
                                    <span>Estimate</span>
                                    <span>→</span>
                                </button>
                            </div>
                        </div>

                        {/* Right Column: 3D High-Contrast Porcelain Lead Desk */}
                        <div className="lg:col-span-5 perspective-container" id="epc-form">
                            <div className="bg-[#FFFFFF] text-[#062319] rounded-3xl p-6 sm:p-8 border-2 border-[#E5A93C]/50 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.7)] relative overflow-hidden card-3d-tilt">
                                {/* Top 3D Shimmer Accent Bar */}
                                <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#062319] via-[#0D3828] to-[#E5A93C]"></div>

                                <div className="space-y-2 mb-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-[#062319] text-[#E5A93C] shadow-xs">
                                            PM Surya Ghar Portal Desk
                                        </span>
                                        <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#10B981]">
                                            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
                                            <span>DBT Portal Live</span>
                                        </span>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-black text-[#062319] tracking-tight">
                                        Request 3D Roof Design & Subsidy
                                    </h3>
                                    <p className="text-xs text-[#4A6357]">
                                        Receive custom system sizing, 3D structural model & ₹78,000 DBT calculation within 24 hours.
                                    </p>
                                </div>

                                {errorMsg && (
                                    <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                                        ⚠️ {errorMsg}
                                    </div>
                                )}

                                <form onSubmit={handleFormSubmit} className="space-y-4" id="lead-form">
                                    {/* Honeypot anti-spam */}
                                    <input
                                        type="text"
                                        name="website_url"
                                        value={honeypot}
                                        onChange={(e) => setHoneypot(e.target.value)}
                                        className="hidden"
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />

                                    {/* Field: Full Name */}
                                    <div>
                                        <label className="block text-xs font-bold text-[#062319] mb-1">
                                            Homeowner Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                                            placeholder="e.g. Rameshwar Narang"
                                            className="w-full px-4 py-3 rounded-xl border border-[#D8CFBF] bg-[#FAF7F2] text-sm text-[#062319] placeholder:text-[#8FA396] focus:outline-none focus:ring-2 focus:ring-[#062319] focus:bg-white transition"
                                        />
                                    </div>

                                    {/* Field: Mobile Number */}
                                    <div>
                                        <label className="block text-xs font-bold text-[#062319] mb-1">
                                            Mobile / WhatsApp Number <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-xs font-bold text-[#4A6357]">
                                                +91
                                            </span>
                                            <input
                                                type="tel"
                                                required
                                                maxLength={10}
                                                value={formData.phone}
                                                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '') }))}
                                                placeholder="9876543210"
                                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#D8CFBF] bg-[#FAF7F2] text-sm text-[#062319] font-mono placeholder:text-[#8FA396] focus:outline-none focus:ring-2 focus:ring-[#062319] focus:bg-white transition"
                                            />
                                        </div>
                                    </div>

                                    {/* Field: Monthly Electricity Bill Range */}
                                    <div>
                                        <label className="block text-xs font-bold text-[#062319] mb-1">
                                            Average Monthly Electricity Bill <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            value={formData.monthlyBill}
                                            onChange={(e) => setFormData((p) => ({ ...p, monthlyBill: e.target.value }))}
                                            className="w-full px-4 py-3 rounded-xl border border-[#D8CFBF] bg-[#FAF7F2] text-sm text-[#062319] focus:outline-none focus:ring-2 focus:ring-[#062319] focus:bg-white transition cursor-pointer"
                                        >
                                            <option value="Under ₹3,000 / mo">Under ₹3,000 / mo (Eligible for 2 kW · ₹60,000 Subsidy)</option>
                                            <option value="₹3,000 - ₹5,000 / mo">₹3,000 - ₹5,000 / mo (Eligible for 3 kW · ₹78,000 Subsidy)</option>
                                            <option value="₹5,000 - ₹10,000 / mo">₹5,000 - ₹10,000 / mo (Eligible for 5 kW · ₹78,000 Subsidy)</option>
                                            <option value="₹10,000 - ₹20,000 / mo">₹10,000 - ₹20,000 / mo (Eligible for 8-10 kW · Max Subsidy)</option>
                                            <option value="₹20,000+ / mo (Bungalow)">₹20,000+ / mo (Bungalow / Villa Setup)</option>
                                        </select>
                                    </div>

                                    {/* Field: City / Location & Terrace Type */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs font-bold text-[#062319] mb-1">
                                                City / Location <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.location}
                                                onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))}
                                                placeholder="e.g. Gurgaon, Hisar, Mohali"
                                                className="w-full px-3.5 py-3 rounded-xl border border-[#D8CFBF] bg-[#FAF7F2] text-sm text-[#062319] placeholder:text-[#8FA396] focus:outline-none focus:ring-2 focus:ring-[#062319] focus:bg-white transition"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-[#062319] mb-1">
                                                Structure Preference
                                            </label>
                                            <select
                                                value={formData.terraceType}
                                                onChange={(e) => setFormData((p) => ({ ...p, terraceType: e.target.value }))}
                                                className="w-full px-3 py-3 rounded-xl border border-[#D8CFBF] bg-[#FAF7F2] text-sm text-[#062319] focus:outline-none focus:ring-2 focus:ring-[#062319] focus:bg-white transition cursor-pointer"
                                            >
                                                <option value="Elevated Pergola (7.5ft)">7.5ft Elevated Pergola</option>
                                                <option value="Glass Bifacial Canopy">Glass Bifacial Canopy</option>
                                                <option value="Villa Superstructure">Villa Superstructure</option>
                                                <option value="Standard Low-Tilt">Standard Low-Tilt Frame</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* 3D Action Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#062319] via-[#0A2E20] to-[#0D3828] hover:from-[#0D3828] hover:to-[#062319] text-[#FAF7F2] font-black text-sm sm:text-base tracking-tight shadow-[0_12px_30px_rgba(6,35,25,0.4)] hover:shadow-[0_16px_40px_rgba(6,35,25,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 border border-[#144A36] mt-2"
                                    >
                                        {submitting ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                <span>Get 3D Design & Subsidy Model</span>
                                                <span className="text-[#E5A93C] text-lg">→</span>
                                            </>
                                        )}
                                    </button>

                                    {/* Privacy & Trust micro-copy */}
                                    <div className="flex items-center justify-between pt-1 text-[11px] text-[#4A6357]">
                                        <span>🔒 100% Confidential</span>
                                        <span>• Zero Obligation</span>
                                        <span>• Instant WhatsApp Callback</span>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PM SURYA GHAR 2026 SUBSIDY MATRIX (COMPACT PREMIUM) ── */}
            <section className="py-12 sm:py-16 bg-[#EFE8DF] border-y border-[#D8CFBF]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D8CFBF] text-[#062319] text-[10px] font-extrabold uppercase tracking-wider">
                            Direct Bank DBT Slabs
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062319] tracking-tight">
                            Official PM Surya Ghar 2026 central subsidy slabs
                        </h2>
                        <p className="text-xs sm:text-sm text-[#4A6357]">
                            Transparent government financial support directly credited to your Aadhaar-linked bank account.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 max-w-4xl mx-auto">
                        {SUBSIDY_SLABS.map((slab, sIdx) => (
                            <div
                                key={sIdx}
                                className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 card-3d-tilt ${
                                    slab.popular
                                        ? 'bg-[#062319] text-[#FAF7F2] shadow-xl border-2 border-[#E5A93C] transform -translate-y-1'
                                        : 'bg-[#FFFFFF] text-[#062319] border border-[#D8CFBF] shadow-xs hover:shadow-md'
                                }`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                            slab.popular ? 'bg-[#E5A93C] text-[#062319]' : 'bg-[#EFE8DF] text-[#062319]'
                                        }`}>
                                            {slab.capacity}
                                        </span>
                                        {slab.popular && (
                                            <span className="text-[9px] font-black text-[#10B981] bg-[#10B981]/20 px-2 py-0.5 rounded-full tracking-wide">
                                                ★ POPULAR
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <div className="text-[10px] uppercase font-bold tracking-wider opacity-60">Central DBT Subsidy</div>
                                        <div className={`text-2xl sm:text-3xl font-black font-mono mt-0.5 tracking-tight ${
                                            slab.popular ? 'text-[#E5A93C]' : 'text-[#062319]'
                                        }`}>
                                            {slab.dbtSubsidy}
                                        </div>
                                        <div className="text-[10px] opacity-75 mt-0.5">{slab.disbursalType}</div>
                                    </div>

                                    <div className="pt-2.5 border-t border-current/10 space-y-1.5 text-[11px]">
                                        <div className="flex justify-between">
                                            <span className="opacity-70">Ideal Bill:</span>
                                            <span className="font-bold">{slab.idealBill}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="opacity-70">Generation:</span>
                                            <span className="font-bold">{slab.monthlyGeneration}</span>
                                        </div>
                                    </div>

                                    <ul className="pt-1.5 space-y-1 text-[11px] opacity-90">
                                        {slab.highlights.map((h, hIdx) => (
                                            <li key={hIdx} className="flex items-center gap-1.5">
                                                <span className={slab.popular ? 'text-[#E5A93C] font-bold' : 'text-[#10B981] font-bold'}>✓</span>
                                                <span className="line-clamp-1">{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={scrollToForm}
                                    className={`mt-4 w-full py-2 px-3 rounded-xl font-bold text-xs tracking-tight transition cursor-pointer shadow-xs ${
                                        slab.popular
                                            ? 'bg-[#E5A93C] text-[#062319] hover:bg-white'
                                            : 'bg-[#062319] text-[#FAF7F2] hover:bg-[#0D3828]'
                                    }`}
                                >
                                    Select {slab.capacity} →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── VERIFIED HOMEOWNER REVIEWS SECTION (NEW LUXURY GRID) ── */}
            <section className="py-14 sm:py-20 bg-[#FAF7F2]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2 mb-10 sm:mb-12">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE8DF] border border-[#D8CFBF] text-[#062319] text-[10px] font-extrabold uppercase tracking-wider">
                            Verified Homeowner Reviews
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#062319] tracking-tight">
                            Rated 4.9/5 by 1,200+ Villa Owners
                        </h2>
                        <p className="text-xs sm:text-sm text-[#4A6357]">
                            Real experiences from homeowners across Gurgaon, Chandigarh, Hisar, Mohali, and Ludhiana who eliminated their electricity bills.
                        </p>

                        {/* Overall Rating Pill */}
                        <div className="pt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D8CFBF] shadow-xs text-xs font-bold text-[#062319]">
                            <span className="text-[#E5A93C] text-sm">★★★★★</span>
                            <span>4.9 / 5.0 Google Reviews (480+ Reviews)</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto">
                        {CUSTOMER_REVIEWS.map((rev, rIdx) => (
                            <div
                                key={rIdx}
                                className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#D8CFBF] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between card-3d-tilt"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1 text-[#E5A93C] text-sm font-bold">
                                            {'★★★★★'}
                                        </div>
                                        <span className="text-[10px] font-black text-[#10B981] bg-[#10B981]/15 px-2 py-0.5 rounded-full">
                                            Verified Owner
                                        </span>
                                    </div>

                                    <p className="text-xs text-[#324B3F] leading-relaxed italic">
                                        &ldquo;{rev.review}&rdquo;
                                    </p>
                                </div>

                                <div className="pt-3 border-t border-[#E6DFD5] space-y-1.5 mt-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="text-xs font-black text-[#062319]">{rev.name}</h4>
                                            <p className="text-[10px] text-[#4A6357]">{rev.location}</p>
                                        </div>
                                        <span className="text-[10px] font-extrabold text-[#E5A93C] font-mono">
                                            {rev.savings}
                                        </span>
                                    </div>
                                    <div className="text-[10px] font-semibold text-[#10B981] flex items-center gap-1">
                                        <span>✓</span>
                                        <span>{rev.dbtStatus}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── REAL NORTH INDIA VILLA TRANSFORMATIONS ── */}
            <section className="py-12 sm:py-16 bg-[#EFE8DF] border-t border-[#D8CFBF]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 sm:mb-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D8CFBF] text-[#062319] text-[10px] font-extrabold uppercase tracking-wider">
                            Real Homes · Verified ROI
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#062319] tracking-tight">
                            See how North India homeowners wiped out their bills
                        </h2>
                        <p className="text-xs sm:text-sm text-[#4A6357]">
                            Real installations in Hisar, Mohali, and Gurgaon with verified DBT subsidy disbursal.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
                        {REAL_HOMES.map((home, hIdx) => (
                            <div
                                key={hIdx}
                                className="bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#D8CFBF] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between card-3d-tilt"
                            >
                                <div className="space-y-3">
                                    <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#FAF7F2]">
                                        <Image
                                            src={home.image}
                                            alt={home.owner}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                        <div className="absolute bottom-2.5 left-2.5 bg-[#062319]/90 backdrop-blur-md text-[#FAF7F2] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/20 shadow-xs">
                                            {home.system}
                                        </div>
                                    </div>

                                    <div className="p-4 space-y-2.5">
                                        <div>
                                            <h4 className="text-sm sm:text-base font-black text-[#062319] leading-tight">{home.owner}</h4>
                                            <p className="text-[11px] text-[#4A6357] font-medium mt-0.5">{home.location}</p>
                                        </div>

                                        {/* Before vs After Bill Card */}
                                        <div className="p-2 sm:p-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DFD5] grid grid-cols-2 gap-2 text-center">
                                            <div>
                                                <div className="text-[9px] uppercase font-bold text-slate-500">Before Grid Bill</div>
                                                <div className="text-xs sm:text-sm font-black text-red-600 line-through mt-0.5">{home.beforeBill}</div>
                                            </div>
                                            <div>
                                                <div className="text-[9px] uppercase font-bold text-slate-500">New Solar Bill</div>
                                                <div className="text-xs sm:text-sm font-black text-[#10B981] mt-0.5">{home.afterBill}</div>
                                            </div>
                                        </div>

                                        <p className="text-[11px] text-[#324B3F] italic leading-snug line-clamp-2">
                                            &ldquo;{home.testimonial}&rdquo;
                                        </p>
                                    </div>
                                </div>

                                <div className="px-4 pb-3.5 pt-2 border-t border-[#E6DFD5] flex items-center justify-between text-[11px] font-bold text-[#062319]">
                                    <span className="text-[#10B981]">✓ {home.subsidy}</span>
                                    <span className="text-[#E5A93C] font-mono">{home.annualSavings}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FUNNEL ISOLATED FOOTER ── */}
            <Footer isLandingPage={true} landingSlug="residential-solar-3" />

            {/* ── MOBILE STICKY CTA BAR ── */}
            <div className="fixed bottom-0 inset-x-0 z-40 bg-[#03150F]/95 backdrop-blur-md border-t border-[#0D3828] p-3 sm:hidden flex items-center justify-between gap-3 shadow-2xl">
                <div className="flex flex-col">
                    <span className="text-[10px] text-[#A3B8AD] uppercase font-bold">PM Surya Ghar</span>
                    <span className="text-xs font-extrabold text-[#E5A93C]">Up to ₹78,000 DBT</span>
                </div>
                <div className="flex items-center gap-2">
                    <a
                        href="tel:+919254986321"
                        className="px-3.5 py-2 rounded-xl bg-[#0D3828] border border-[#164D3B] text-[#FAF7F2] text-xs font-bold"
                    >
                        Call
                    </a>
                    <button
                        onClick={scrollToForm}
                        className="px-4 py-2 rounded-xl bg-[#E5A93C] text-[#062319] text-xs font-black shadow-md cursor-pointer"
                    >
                        Claim Subsidy →
                    </button>
                </div>
            </div>

            {/* ── MODAL: INSTANT CONFIRMATION & WHATSAPP DESK ── */}
            {showThankYouModal && submittedLead && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
                    <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 max-w-lg w-full border-2 border-[#D8CFBF] shadow-2xl space-y-5 text-center text-[#062319] relative card-3d-tilt">
                        <button
                            onClick={() => setShowThankYouModal(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-black text-xl font-bold cursor-pointer"
                        >
                            ✕
                        </button>

                        <div className="w-16 h-16 rounded-full bg-[#10B981]/20 border-2 border-[#10B981] text-[#10B981] flex items-center justify-center mx-auto text-2xl font-black shadow-md">
                            ✓
                        </div>

                        <div className="space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-full">
                                Application Received
                            </span>
                            <h3 className="text-2xl font-black tracking-tight text-[#062319]">
                                Thank You, {submittedLead.name}!
                            </h3>
                            <p className="text-xs text-[#4A6357]">
                                Your residential solar feasibility & ₹78,000 DBT subsidy calculation has been scheduled.
                            </p>
                        </div>

                        <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E6DFD5] text-left text-xs space-y-1.5 shadow-xs">
                            <div className="flex justify-between">
                                <span className="text-[#4A6357]">Phone:</span>
                                <span className="font-mono font-bold text-[#062319]">+91 {submittedLead.phone}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#4A6357]">City / Location:</span>
                                <span className="font-bold text-[#062319]">{submittedLead.location}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#4A6357]">Bill Range:</span>
                                <span className="font-bold text-[#062319]">{submittedLead.monthlyBill}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[#4A6357]">Design Style:</span>
                                <span className="font-bold text-[#062319]">{submittedLead.terraceType}</span>
                            </div>
                        </div>

                        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                            <a
                                href={`https://wa.me/919254986321?text=${encodeURIComponent(
                                    `Hello Divvy Solar, I just submitted my solar request for ${submittedLead.name} (${submittedLead.location}). Please share my 3D roof design & subsidy model.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs shadow-lg transition flex items-center justify-center gap-2"
                            >
                                <span>Connect Instantly on WhatsApp</span>
                                <span>💬</span>
                            </a>
                            <button
                                onClick={() => setShowThankYouModal(false)}
                                className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-[#062319] text-[#FAF7F2] font-bold text-xs hover:bg-[#0D3828] transition"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
