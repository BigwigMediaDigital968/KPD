"use client";
import React from "react";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { useHoverCarousel, CarouselImages, CarouselDots } from "./HoverCarousel";
import img1 from "../assets/IMG-20211025-WA0004 (1).jpg";
import img2 from "../assets/IMG-20211025-WA0005.jpg";
import img3 from "../assets/IMG-20211025-WA0006 (1).jpg";
import l41 from "../assets/L-4-1_DLF-Phase-2_corner.jpg";
import l41Front from "../assets/L-4-1_DLF-Phase-2_front.jpg";

interface Project {
  /** One photo, or several to cycle through on hover. */
  img: StaticImageData | StaticImageData[];
  title: string;
  area: string;
}

const projects: Project[] = [
  { img: [l41, l41Front], title: "L-4/1", area: "DLF Phase II, Gurugram · 357 sq. yd" },
  { img: img1, title: "3, Sanjay Nagar", area: "Gulabi Bagh, Delhi" },
  { img: img2, title: "4, Sanjay Nagar", area: "Gulabi Bagh, Delhi" },
  { img: img3, title: "P-3/15", area: "DLF Phase II, Gurugram" },
];

/** Card photo. With several images it cycles while hovered, with dots to jump between them. */
function CardPhoto({ project }: { project: Project }) {
  const images = Array.isArray(project.img) ? project.img : [project.img];
  const { index, pick, hoverProps } = useHoverCarousel(images.length);

  return (
    <div className="relative h-[420px] md:h-[460px] overflow-hidden rounded-[24px] bg-gray-100" {...hoverProps}>
      <CarouselImages
        images={images}
        index={index}
        alt={`Builder floor at ${project.title}, ${project.area}, delivered by KPD`}
        sizes="(min-width: 1024px) 21vw, (min-width: 768px) 42vw, 78vw"
        className="object-top origin-top"
      />
      <span className="absolute top-4 left-4 bg-white/90 text-[var(--primary-color)] text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full">
        Delivered
      </span>
      <CarouselDots count={images.length} index={index} onPick={pick} label={project.title} className="absolute bottom-4 inset-x-0" />
    </div>
  );
}

const FeaturedProjects: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="w-11/12 max-w-[88rem] mx-auto">
        {/* Heading row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 md:gap-6 mb-6 md:mb-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-[42px] font-semibold tracking-[-0.015em] leading-[1.1] text-gray-900">
              Delivered Projects
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Builder floors KPD has completed and handed over across Delhi and
              Gurugram.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex flex-none items-center gap-2 font-semibold text-gray-900 rounded-full ring-1 ring-gray-200 px-5 py-2.5 hover:bg-gray-50 transition"
          >
            View all projects
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grid on desktop, swipe row on mobile */}
        <div className="-mx-[4.1667%] md:mx-0 px-[4.1667%] md:px-0 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide pb-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group snap-start flex-none w-[78%] sm:w-[46%] md:w-auto"
            >
              <CardPhoto project={project} />
              <div className="pt-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {project.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                  <MapPin size={14} /> {project.area}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
