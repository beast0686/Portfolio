import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { MdArrowOutward } from "react-icons/md";
import "./styles/Credentials.css";

gsap.registerPlugin(ScrollTrigger);

const publications = [
  {
    title:
      "Classical RAG for Semantic Search & Quantum Modules for Research Evaluation",
    venue: "IEEE IITCEE 2026, Bangalore",
    authors: "Anirudh R, Aman Fayazahmed Soudagar, Swetha M D",
    date: "Jan 2026",
    link: "https://doi.org/10.1109/iitcee67948.2026.11394480",
  },
  {
    title:
      "Emotion-Driven Adaptive Meme Recommendation System: A Novel Approach to Context-Aware Digital Expression",
    venue: "IEEE CICN 2025, NIT Goa",
    authors: "Aditya A, Aman Fayazahmed Soudagar, Chirag P Rao, Chayadevi M L",
    date: "Dec 2025",
    link: "https://doi.org/10.1109/cicn67655.2025.11368237",
  },
  {
    title: "LLM Hallucinations for RAG and KG Enhancement",
    venue: "IEEE CICN 2025, NIT Goa",
    authors: "Anirudh R, Aman Fayazahmed Soudagar, Chayadevi M L",
    date: "Dec 2025",
    link: "https://doi.org/10.1109/cicn67655.2025.11368193",
  },
];

type Certification = {
  title: string;
  issuer: string;
  result?: string;
  date: string;
  link?: string;
};

const certifications: Certification[] = [
  {
    title: "Edge Computing",
    issuer: "NPTEL, IIT Kanpur",
    result: "Elite + Silver (82%)",
    date: "Mar 2026",
    link: "https://nptel.ac.in/noc/E_Certificate/NOC26CS30S55220126003130805",
  },
  {
    title: "Represented Kazunov 1AI",
    issuer: "Bangalore Tech Summit",
    date: "Nov 2025",
  },
  {
    title: "Distributed Systems",
    issuer: "NPTEL, IIT Kanpur",
    result: "Elite + Silver (75%)",
    date: "Sep 2025",
    link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS130S13210269509161382",
  },
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    date: "Jan 2025",
    link: "https://courses.cognitiveclass.ai/certificates/d2e3a90aea674587b6335468a16a4ea1",
  },
  {
    title: "Data Visualization with Python",
    issuer: "IBM",
    date: "Jan 2025",
    link: "https://courses.cognitiveclass.ai/certificates/de385f5549e54a9b8dfbecd49aebb228",
  },
  {
    title: "Enigma Redesigned",
    issuer: "Christ University",
    result: "First Place",
    date: "Dec 2024",
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    date: "May 2024",
    link: "https://courses.cognitiveclass.ai/certificates/4d8b5dac44244a8295428c23f306579b",
  },
];

// const education = [
//   {
//     title: "BNM Institute of Technology",
//     detail: "Bachelor of Engineering in Computer Science, CGPA 9.02",
//     location: "Bengaluru, India",
//     date: "2022 – 2026",
//   },
//   {
//     title: "Indian National PU College",
//     detail: "Pre-university College, 85.5%",
//     location: "Bengaluru, India",
//     date: "2020 – 2022",
//   },
//   {
//     title: "Delhi Public School Bengaluru South",
//     detail: "Central Board of Secondary Education, 83.4%",
//     location: "Bengaluru, India",
//     date: "2014 – 2020",
//   },
// ];

const TOGGLE_ACTIONS = "play none none reverse";

// resizeUtils kills every ScrollTrigger on resize except "work" and ids with this prefix
const triggerId = (name: string) => `credentials-${name}`;

const Credentials = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current!;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const splits: SplitType[] = [];

      // Headings: same character reveal as the About and What I Do titles
      root.querySelectorAll<HTMLElement>("h2").forEach((heading, i) => {
        const split = new SplitType(heading, { types: "words,chars" });
        splits.push(split);
        gsap.fromTo(
          split.chars,
          { autoAlpha: 0, y: 80, rotate: 10 },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.8,
            ease: "power2.inOut",
            stagger: 0.03,
            scrollTrigger: {
              id: triggerId(`heading-${i}`),
              trigger: heading,
              start: "top 80%",
              toggleActions: TOGGLE_ACTIONS,
            },
          }
        );
      });

      // Publications: a beam crosses the row on scroll and lights the title behind it
      root.querySelectorAll<HTMLElement>(".pub-row").forEach((row, i) => {
        const split = new SplitType(
          row.querySelector<HTMLElement>(".pub-title-text")!,
          { types: "words" }
        );
        splits.push(split);
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              id: triggerId(`pub-${i}`),
              trigger: row,
              start: "top 85%",
              end: "top 45%",
              scrub: 0.5,
            },
          })
          .fromTo(
            row.querySelector(".pub-beam"),
            { width: "0%" },
            { width: "100%", duration: 1 },
            0
          )
          .fromTo(
            split.words,
            { opacity: 0.15 },
            { opacity: 1, duration: 0.2, stagger: { amount: 0.7 } },
            0.1
          )
          .fromTo(
            row.querySelectorAll(".pub-date, .pub-meta, h3 svg"),
            { opacity: 0.15 },
            { opacity: 1, duration: 0.4 },
            0.5
          )
          .fromTo(
            row.querySelector(".pub-dot"),
            { opacity: 1 },
            { opacity: 0, duration: 0.15 },
            0.95
          );
      });

      // Certifications: dashed frames draw open and flicker on, like What I Do
      root.querySelectorAll<HTMLElement>(".cert").forEach((cert, i) => {
        gsap
          .timeline({
            delay: (cert.offsetLeft / cert.parentElement!.offsetWidth) * 0.5,
            scrollTrigger: {
              id: triggerId(`cert-${i}`),
              trigger: cert,
              start: "top 85%",
              toggleActions: TOGGLE_ACTIONS,
            },
          })
          .fromTo(
            cert.querySelector(".cert-frame"),
            { clipPath: "inset(0% 50% 0% 50%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.8,
              ease: "power2.out",
            },
            0
          )
          .fromTo(
            cert.querySelectorAll(".cert-corner"),
            { opacity: 0 },
            { opacity: 1, duration: 0.2 },
            0.4
          )
          .fromTo(
            cert.querySelector(".cert-body"),
            { opacity: 0 },
            { keyframes: { opacity: [0, 0, 1, 0, 1] }, duration: 0.5 },
            0.5
          );
      });

      return () => splits.forEach((split) => split.revert());
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section
        className="credentials-section section-container"
        id="publications"
      >
        <h2>
          My <span>Publications</span>
        </h2>
        <ul className="pub-list">
          {publications.map((pub) => (
            <li className="pub-row" key={pub.title}>
              <div className="pub-beam">
                <div className="pub-dot"></div>
              </div>
              <span className="pub-date">{pub.date}</span>
              <div>
                <h3>
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="disable"
                  >
                    <span className="pub-title-text">{pub.title}</span>
                    <MdArrowOutward />
                  </a>
                </h3>
                <p className="pub-meta pub-venue">{pub.venue}</p>
                <p className="pub-meta">{pub.authors}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="credentials-section section-container"
        id="certifications"
      >
        <h2>
          Certifications <span>& Achievements</span>
        </h2>
        <ul className="cert-list">
          {certifications.map((cert) => (
            <li
              className={cert.link ? "cert cert-linked" : "cert"}
              key={cert.title}
            >
              <div className="cert-frame"></div>
              <i className="cert-corner"></i>
              <i className="cert-corner"></i>
              <i className="cert-corner"></i>
              <i className="cert-corner"></i>
              <div className="cert-body">
                <span className="cert-date">{cert.date}</span>
                <h3>
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="disable"
                    >
                      {cert.title}
                    </a>
                  ) : (
                    cert.title
                  )}
                </h3>
                <p>{cert.issuer}</p>
                {cert.result && <p className="cert-result">{cert.result}</p>}
                {cert.link && (
                  <div className="cert-arrow">
                    <MdArrowOutward />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* <section className="credentials-section section-container" id="education">
        <h2>
          My <span>Education</span>
        </h2>
        <ul className="pub-list">
          {education.map((school) => (
            <li className="pub-row" key={school.title}>
              <span className="pub-date">{school.date}</span>
              <div>
                <h3>{school.title}</h3>
                <p className="pub-meta pub-venue">{school.detail}</p>
                <p className="pub-meta">{school.location}</p>
              </div>
            </li>
          ))}
        </ul>
      </section> */}
    </div>
  );
};

export default Credentials;
