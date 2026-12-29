import { ReactNode } from "react";
import "./styles/Career.css";

type Role = {
  title: string;
  company: string;
  period: string;
  year: string;
  description: ReactNode;
};

const roles: Role[] = [
  {
    title: "Software Developer",
    company: "Freelancer",
    period: "Sep 2026 – Present · Bengaluru, India",
    year: "NOW",
    description: (
      <>
        Developed and deployed the official{" "}
        <a
          href="https://trousseauinstyle.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Trousseau in Style
        </a>{" "}
        website, with interactive galleries, category-based filtering, and streamlined consultation booking. Engineered StayWhereTo.in, a full-stack accommodation booking platform with dedicated Guest, Vendor, and Admin portals, real-time reservation holds, atomic capacity locking, offline payment verification, and host revenue tracking.
      </>
    ),
  },
  {
    title: "Artificial Intelligence Engineer",
    company: "DELTTECH",
    period: "Aug 2026 – Present · Muscat, Oman · Remote",
    year: "NOW",
    description:
      "Developed a bilingual Intelligent Document Processing and Verification System for the Distribution Code Review Panel (DCRP), enabling automated document processing and verification. Currently developing a bilingual RAG chatbot for the DCRP Public Portal and an AI inspection workflow that identifies faulty electric meter installations for BluField.",
  },
  {
    title: "Full Stack Engineer",
    company: "DELTTECH",
    period: "Mar 2026 – Present · Muscat, Oman · Remote",
    year: "NOW",
    description: (
      <>
        Revamped and maintain the{" "}
        <a href="https://oazri.com/" target="_blank" rel="noopener noreferrer">
          Oazri
        </a>{" "}
        platform architecture to improve scalability, reliability, and user experience. Added a cross-platform iOS and Android app, Amwal Pay checkout, an automated vendor payout system, and a B2B model for government offices and educational institutions. Also delivered brand websites for Seasons Floral, DELTTECH, Elite Oman, and IBGTech.
      </>
    ),
  },
  {
    title: "AI Engineer",
    company: "Kazunov 1AI",
    period: "Sep 2025 – Feb 2026 · Bengaluru, India · Hybrid",
    year: "2025",
    description:
      "Streamlined underwriting workflows and improved data reliability with a real-time dashboard and integrated data validation. Standardized financial risk assessment with a rule-based engine that automates proposer Finance Scores. Strengthened health risk assessment with a scoring system combining quantitative risk metrics and Tele-MERT sentiment analysis.",
  },
  {
    title: "Software Engineer Intern",
    company: "Kazunov 1AI",
    period: "Jun 2025 – Aug 2025 · Bengaluru, India · Hybrid",
    year: "2025",
    description:
      "Three-month internship that led to a promotion to AI Engineer.",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {roles.map((role) => (
            <div className="career-info-box" key={`${role.company}-${role.title}`}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{role.title}</h4>
                  <h5>{role.company}</h5>
                  <h6>{role.period}</h6>
                </div>
                <h3>{role.year}</h3>
              </div>
              <p>{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
