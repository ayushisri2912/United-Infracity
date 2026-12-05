import React, { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImage from "/images/bird eye.webp";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
    "Quality Construction",
    "Thoughtful Planning",
    "Architectural Excellence",
    "Prime Location Focus",
    "Transparent Dealings",
    "Customer-Centric Approach",
];

const AboutUnitedInfracity = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Left side content animation
            gsap.from(".about-united-reveal", {
                y: 35,
                opacity: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    once: true,
                },
            });

            // Image reveal animation
            gsap.fromTo(
                ".about-united-image",
                {
                    clipPath: "inset(0 100% 0 0)",
                },
                {
                    clipPath: "inset(0 0% 0 0)",
                    duration: 1.4,
                    ease: "power3.inOut",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        once: true,
                    },
                }
            );

            // Highlights animation
            gsap.from(".about-united-highlight", {
                y: 15,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".about-united-highlights",
                    start: "top 90%",
                    once: true,
                },
            });

            // Black branding box animation
            gsap.from(".about-united-badge", {
                y: 30,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".about-united-image",
                    start: "top 75%",
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative bg-white py-12 md:py-14 lg:py-16 border-b border-[#E5E5E5] overflow-hidden"
        >
            <div className="max-w-[1550px] w-full mx-auto px-4 sm:px-8 lg:px-14">

                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14">

                    {/* ================= LEFT CONTENT ================= */}

                    <div>

                        {/* Small Heading */}
                        <div className="about-united-reveal flex items-center gap-3 mb-5">
                            <span className="w-8 h-[1px] bg-[#B29458]" />

                            <span className="text-[#B29458] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
                                About United Infracity Private Limited
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h2
                            className="about-united-reveal text-[36px] sm:text-[44px] lg:text-[52px] xl:text-[58px] leading-[1.1] text-[#141414] font-semibold mb-6"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                            }}
                        >
                            Building Excellence,
                            <span className="block italic font-medium text-[#B29458]">
                                Shaping the Future.
                            </span>
                        </h2>

                        {/* Description */}
                        <div
                            className="about-united-reveal space-y-4 text-[#555555] text-[14px] md:text-[15px] leading-[1.9]"
                            style={{
                                fontFamily: "'Montserrat', sans-serif",
                            }}
                        >
                            <p>
                                United Infracity Private Limited is a real
                                estate development company dedicated to
                                creating thoughtfully planned spaces that
                                combine architectural excellence, quality
                                construction and contemporary living.
                            </p>

                            <p>
                                With a vision to transform urban lifestyles,
                                our approach focuses on meaningful
                                developments, customer satisfaction and
                                long-term value. United Orchid Heights
                                reflects our vision of refined residential
                                living.
                            </p>
                        </div>

                        {/* Corporate Highlights */}
                        <div className="about-united-highlights grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 mt-7">

                            {highlights.map((item, index) => (
                                <div
                                    key={index}
                                    className="about-united-highlight flex items-center gap-2.5"
                                >
                                    <CheckCircle2
                                        size={17}
                                        strokeWidth={1.8}
                                        className="text-[#B29458] shrink-0"
                                    />

                                    <span className="text-[13px] md:text-[14px] text-[#333333] font-medium">
                                        {item}
                                    </span>
                                </div>
                            ))}

                        </div>

                        {/* CTA Button: Discover Our Journey */}
                        <div className="about-united-reveal mt-8">
                            <Link
                                to="/about"
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                className="relative overflow-hidden group px-7 py-3.5 bg-[#111111] text-white font-medium text-xs uppercase tracking-[0.18em] rounded-none transition-colors duration-400 cursor-pointer inline-flex items-center justify-center gap-2.5 shadow-xs"
                            >
                                {/* Sliding Golden Fill Layer */}
                                <span className="absolute inset-0 bg-[#B99A55] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out z-0" />
                                <span className="relative z-10 flex items-center gap-2 group-hover:text-[#111111] transition-colors duration-400">
                                    <span>Discover Our Journey</span>
                                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                                </span>
                            </Link>
                        </div>

                    </div>

                    {/* ================= RIGHT IMAGE ================= */}

                    <div className="relative pb-8 pr-3 sm:pr-5">

                        {/* Main Image */}
                        <div className="about-united-image relative overflow-hidden h-[350px] sm:h-[440px] lg:h-[490px]">

                            <img
                                src={aboutImage}
                                alt="United Infracity architectural planning concept"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />

                        </div>

                        {/* Golden Decorative Border */}
                        <div className="absolute top-[-10px] right-0 w-24 h-24 border-t border-r border-[#B29458] pointer-events-none" />

                        {/* Overlapping Black Branding Box */}
                        <div className="about-united-badge absolute bottom-0 right-0 bg-[#141414] px-6 py-6 sm:px-9 sm:py-8 text-center shadow-xl">

                            <h3
                                className="text-[#C5A365] text-2xl sm:text-3xl italic font-semibold"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                }}
                            >
                                Built on Vision
                            </h3>

                            <div className="w-8 h-[1px] bg-[#B29458] mx-auto my-3" />

                            <p className="text-[#D1D1D1] text-[9px] sm:text-[10px] uppercase tracking-[0.2em]">
                                Defined by Excellence
                            </p>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default AboutUnitedInfracity;