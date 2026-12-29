import {
  FaGithub,
  FaGoogleScholar,
  FaLinkedinIn,
  FaOrcid,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    const cleanups = Array.from(social.querySelectorAll("span")).map((elem) => {
      const link = elem.querySelector("a") as HTMLElement;

      let mouseX = elem.offsetWidth / 2;
      let mouseY = elem.offsetHeight / 2;
      let currentX = 0;
      let currentY = 0;
      let frame = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        frame = requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        // Measure on every move: the icons shift when the window resizes
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      updatePosition();

      return () => {
        document.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(frame);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="https://github.com/beast0686" target="_blank">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href="https://linkedin.com/in/aman-soudagar" target="_blank">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://scholar.google.com/citations?user=nc4oqqkAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Scholar"
          >
            <FaGoogleScholar />
          </a>
        </span>
        <span>
          <a
            href="https://orcid.org/0009-0000-0857-1164"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ORCID"
          >
            <FaOrcid />
          </a>
        </span>
        {/* <span>
          <a href="https://x.com" target="_blank">
            <FaXTwitter />
          </a>
        </span>
        <span>
          <a href="https://www.instagram.com/aman__soudagar/" target="_blank">
            <FaInstagram />
          </a>
        </span> */}
      </div>
      <a className="resume-button" href="https://drive.google.com/file/d/17ftQIlUqgdiCkOzQH5icIMUkdGhQhwke/view?usp=sharing" target="_blank" rel="noopener noreferrer">
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
