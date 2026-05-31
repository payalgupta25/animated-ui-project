// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const projects = [
//   {
//     number: "01",
//     title: "VOXKET.AI",
//     role: "Web Developer Intern",
//     period: "Sep 2025 — Dec 2025",
//     color: "#5B7FFF",
//     metrics: [
//       "+20 Lighthouse",
//       "SEO Optimized",
//       "Agentic AI",
//       "Next.js + TS",
//     ],
//     description:
//       "Engineered scalable frontend modules, improved indexing performance through SEO best practices, and optimized accessibility, performance, and API workflows.",
//   },
//   {
//     number: "02",
//     title: "GOTOGETHER",
//     role: "Ride Sharing Platform",
//     period: "MERN Stack",
//     color: "#22C55E",
//     metrics: [
//       "25% CO₂ ↓",
//       "SOS System",
//       "JWT + MFA",
//       "Maps API",
//     ],
//     description:
//       "Built a long-term ride-sharing ecosystem with commuter circles, women-only ride filters, emergency alerts, and route optimization.",
//   },
//   {
//     number: "03",
//     title: "T&C ANALYZER",
//     role: "AI Chrome Extension",
//     period: "Gemini + BERT",
//     color: "#F97316",
//     metrics: [
//       "Risk Detection",
//       "LLM Powered",
//       "Clause Analysis",
//       "Privacy Scanner",
//     ],
//     description:
//       "Analyzes Terms & Privacy Policies in real-time and highlights risky clauses with simplified summaries.",
//   },
//   {
//     number: "04",
//     title: "LEETMARK",
//     role: "Chrome Extension",
//     period: "Gemini API",
//     color: "#A855F7",
//     metrics: [
//       "Markdown Export",
//       "AI Summaries",
//       "Live Preview",
//       "LeetCode Ready",
//     ],
//     description:
//       "Generates structured solution writeups automatically using AI-powered context-aware summarization.",
//   },
// ];

// export default function Reveal() {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const cards = gsap.utils.toArray(".project-block");

//     cards.forEach((card) => {
//       gsap.fromTo(
//         card,
//         {
//           opacity: 0.2,
//           y: 100,
//         },
//         {
//           opacity: 1,
//           y: 0,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: card,
//             start: "top 75%",
//             end: "top 30%",
//             scrub: 1,
//           },
//         }
//       );
//     });

//     ScrollTrigger.refresh();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative bg-[#050505] text-white"
//     >
//       <div className="mx-auto max-w-7xl flex">
//         {/* LEFT STICKY PANEL */}
//         <div className="sticky top-0 h-screen w-[40%] flex flex-col justify-center px-12 border-r border-white/10">
//           <p className="uppercase tracking-[0.4em] text-xs text-neutral-500 mb-6">
//             Experience
//           </p>

//           <h2 className="text-[7vw] font-black tracking-[-0.08em] leading-none">
//             WORK
//           </h2>

//           <h2 className="text-[7vw] font-black tracking-[-0.08em] leading-none text-neutral-700">
//             TIMELINE
//           </h2>

//           <div className="mt-12 h-px w-24 bg-white/20" />

//           <p className="mt-8 text-neutral-500 max-w-sm">
//             Building AI products, developer tools,
//             productivity extensions and scalable web platforms.
//           </p>
//         </div>

//         {/* RIGHT SCROLL AREA */}
//         <div className="w-[60%]">
//           {projects.map((project) => (
//             <div
//               key={project.number}
//               className="project-block min-h-screen flex items-center px-12"
//             >
//               <div className="relative w-full">

//                 {/* Glow */}
//                 <div
//                   className="absolute -z-10 w-[400px] h-[400px] rounded-full blur-[150px]"
//                   style={{
//                     background: project.color,
//                     opacity: 0.15,
//                   }}
//                 />

//                 {/* Number */}
//                 <div
//                   className="text-[10rem] md:text-[14rem] font-black leading-none"
//                   style={{
//                     color: `${project.color}20`,
//                   }}
//                 >
//                   {project.number}
//                 </div>

//                 {/* Role */}
//                 <div className="mt-4">
//                   <p
//                     className="text-sm uppercase tracking-[0.3em]"
//                     style={{ color: project.color }}
//                   >
//                     {project.role}
//                   </p>

//                   <p className="text-neutral-500 mt-2">
//                     {project.period}
//                   </p>
//                 </div>

//                 {/* Title */}
//                 <h3 className="mt-6 text-6xl md:text-8xl font-black tracking-[-0.08em]">
//                   {project.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="mt-8 max-w-xl text-lg text-neutral-400 leading-relaxed">
//                   {project.description}
//                 </p>

//                 {/* Metrics */}
//                 <div className="mt-12 grid grid-cols-2 gap-4 max-w-lg">
//                   {project.metrics.map((metric) => (
//                     <div
//                       key={metric}
//                       className="
//                         border
//                         border-white/10
//                         bg-white/[0.03]
//                         rounded-2xl
//                         px-5
//                         py-4
//                         backdrop-blur-xl
//                       "
//                     >
//                       {metric}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    year: "2025",
    title: "VOXKET.AI",
    role: "Web Developer Intern",
    color: "#4F46E5",
    points: [
      "+20 Lighthouse Score",
      "SEO Optimization",
      "Agentic AI Platform",
      "Next.js + TypeScript",
    ],
  },
  {
    year: "PROJECT",
    title: "GOTOGETHER",
    role: "Ride Sharing Ecosystem",
    color: "#22C55E",
    points: [
      "25% CO₂ Reduction",
      "SOS Emergency System",
      "Women-only Rides",
      "Maps Integration",
    ],
  },
  {
    year: "PROJECT",
    title: "T&C ANALYZER",
    role: "AI Chrome Extension",
    color: "#F97316",
    points: [
      "Gemini API",
      "BERT Models",
      "Risk Detection",
      "Privacy Analysis",
    ],
  },
  {
    year: "PROJECT",
    title: "LEETMARK",
    role: "Developer Productivity Tool",
    color: "#A855F7",
    points: [
      "Markdown Generator",
      "AI Summaries",
      "Chrome Extension",
      "Live Preview",
    ],
  },
];

export default function Reveal() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".exp-block").forEach((block) => {
        gsap.from(block, {
          opacity: 0,
          y: 120,
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: block,
            start: "top 80%",
          },
        });
      });

      gsap.utils.toArray(".floating-word").forEach((word) => {
        gsap.to(word, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: word,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-black text-white py-32 overflow-hidden"
    >
      {/* Heading */}

      <div className="max-w-7xl mx-auto px-6 mb-40">
        <p className="uppercase tracking-[0.4em] text-neutral-500 text-xs mb-6">
          Experience & Projects
        </p>

        <h2 className="text-[clamp(4rem,12vw,10rem)] font-black tracking-[-0.08em] leading-none">
          SELECTED
        </h2>

        <h2 className="text-[clamp(4rem,12vw,10rem)] font-black tracking-[-0.08em] leading-none text-neutral-700">
          WORK
        </h2>
      </div>

      {experiences.map((exp, index) => (
        <div
          key={exp.title}
          className="
            exp-block
            relative
            max-w-7xl
            mx-auto
            px-6
            mb-48
          "
        >
          {/* Giant Floating Label */}

          <div
            className="
              floating-word
              absolute
              right-0
              top-0
              text-[20vw]
              font-black
              leading-none
              opacity-[0.05]
              pointer-events-none
              select-none
            "
          >
            0{index + 1}
          </div>

          {/* Small Label */}

          <div
            className="text-sm uppercase tracking-[0.3em] mb-6"
            style={{ color: exp.color }}
          >
            {exp.year}
          </div>

          {/* Title */}

          <h3
            className="
              text-[clamp(3rem,9vw,8rem)]
              font-black
              tracking-[-0.08em]
              leading-[0.9]
            "
          >
            {exp.title}
          </h3>

          {/* Role */}

          <div className="mt-6 text-xl md:text-2xl text-neutral-400">
            {exp.role}
          </div>

          {/* Metrics */}

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {exp.points.map((point) => (
              <div key={point}>
                <div
                  className="h-[2px] mb-4"
                  style={{ backgroundColor: exp.color }}
                />

                <p className="text-neutral-300 text-sm md:text-base">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Final Statement */}

      <div className="max-w-7xl mx-auto px-6 mt-40">
        <h2
          className="
            text-[clamp(4rem,10vw,8rem)]
            font-black
            tracking-[-0.08em]
            leading-none
          "
        >
          BUILDING
        </h2>

        <h2
          className="
            text-[clamp(4rem,10vw,8rem)]
            font-black
            tracking-[-0.08em]
            leading-none
            text-neutral-700
          "
        >
          PRODUCTS
        </h2>

        <h2
          className="
            text-[clamp(4rem,10vw,8rem)]
            font-black
            tracking-[-0.08em]
            leading-none
          "
        >
          THAT MATTER.
        </h2>
      </div>
    </section>
  );
}