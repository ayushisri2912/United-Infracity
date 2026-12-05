import React, { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    id: 1,
    category: "Corporate Events",
    title: "Celebrating New Beginnings",
    description:
      "Discover meaningful moments, milestones and connections that define our journey at United Infracity.",
    image: "/images/event4.png",
  },
  {
    id: 2,
    category: "Project Updates",
    title: "Building Tomorrow",
    description:
      "A closer look at our vision for modern urban development.",
    image: "/images/event2.jpg",
  },
  {
    id: 3,
    category: "Company Activities",
    title: "Connecting for Growth",
    description:
      "Bringing people, ideas and opportunities together.",
    image: "/images/event1.png",
  },
];

const NewsEventsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from(".events-heading", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      // Image masked reveal animation
      gsap.utils.toArray(".event-image").forEach((image) => {
        gsap.fromTo(
          image,
          {
            clipPath: "inset(0 100% 0 0)",
          },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: image,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // Content animation
      gsap.utils.toArray(".event-content").forEach((content) => {
        gsap.from(content, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: content,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F9F7F2] border-b border-[#E8E2D5] py-8 md:py-10 text-[#141414] overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">

        {/* Section Heading */}
        <div className="events-heading text-center max-w-3xl mx-auto mb-6">

          <div className="flex items-center justify-center gap-3 mb-2.5">
            <span className="w-10 h-px bg-[#C49D55]" />

            <span className="text-xs sm:text-sm tracking-[0.25em] uppercase text-[#C49D55]">
              News & Events
            </span>

            <span className="w-10 h-px bg-[#C49D55]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal leading-tight text-[#141414]">
            Beyond Developments
          </h2>

          <div className="w-12 h-px bg-[#C49D55] mx-auto mt-3 mb-3" />

          <p className="text-sm md:text-[15px] text-[#65605A] leading-relaxed">
            Celebrating milestones, meaningful connections and
            moments that define our journey.
          </p>
        </div>

        {/* Events Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-10">

          {/* Left Side Featured Event */}
          <div className="group">

            <Link
              to="/media-coverages"
              className="event-image block relative overflow-hidden h-[230px] sm:h-[270px] lg:h-[300px]"
            >
              <img
                src={events[0].image}
                alt={events[0].title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute top-4 left-4 bg-[#141414]/90 px-4 py-2">
                <span className="text-[10px] tracking-widest uppercase text-[#C49D55]">
                  Featured Event
                </span>
              </div>
            </Link>

            <div className="event-content pt-4">

              <span className="text-xs tracking-[0.18em] uppercase text-[#C49D55]">
                {events[0].category}
              </span>

              <h3 className="font-serif text-2xl md:text-3xl mt-1.5 text-[#141414]">
                {events[0].title}
              </h3>

              <p className="text-[#65605A] text-sm leading-relaxed mt-2 max-w-xl">
                {events[0].description}
              </p>

              <Link
                to="/media-coverages"
                className="inline-flex items-center gap-3 mt-3 text-[#C49D55] text-xs uppercase tracking-widest"
              >
                Explore Event
                <ArrowUpRight size={16} />
              </Link>

            </div>
          </div>

          {/* Right Side Events */}
          <div className="flex flex-col justify-start gap-5">

            {events.slice(1).map((event, index) => (
              <article
                key={event.id}
                className={`group grid grid-cols-1 sm:grid-cols-[45%_1fr] items-center gap-5 ${
                  index === 0
                    ? "pb-5 border-b border-[#C49D55]/20"
                    : ""
                }`}
              >

                {/* Event Image */}
                <Link
                  to="/media-coverages"
                  className="event-image block overflow-hidden h-[180px]"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                {/* Event Details */}
                <div className="event-content">

                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-[#C49D55]">
                    {event.category}
                  </span>

                  <h3 className="font-serif text-2xl lg:text-[27px] leading-tight mt-1.5 text-[#141414]">
                    {event.title}
                  </h3>

                  <p className="text-sm text-[#65605A] leading-relaxed mt-2">
                    {event.description}
                  </p>

                  <Link
                    to="/media-coverages"
                    className="inline-flex items-center gap-2 text-[#C49D55] text-xs uppercase tracking-wider mt-3"
                  >
                    Read More
                    <ArrowUpRight size={15} />
                  </Link>

                </div>
              </article>
            ))}

          </div>
        </div>

        {/* View All Events Button */}
        <div className="flex justify-center mt-6 md:mt-7">

          <Link
            to="/media-coverages"
            className="group inline-flex items-center justify-center gap-4 bg-[#141414] border border-[#C49D55] px-7 py-3.5 text-[#C49D55] text-xs font-medium uppercase tracking-[0.15em] transition-all duration-500 hover:bg-[#C49D55] hover:text-[#141414]"
          >
            View All News & Events

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>
      </div>
    </section>
  );
};

export default NewsEventsSection;