import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LeetCodeIcon from "./LeetCodeIcon";
import ParticleField from "./ParticleField";
import { profile } from "../constants/constants";
import "../assets/styles/Main.scss";

import dp from "../assets/images/dp.jpeg";

const socialLinks = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
];

interface MainProps {
  mode?: string;
}

function Main({ mode = "dark" }: MainProps) {
  const renderSocialLinks = () =>
    socialLinks.map(({ href, label, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        title={label}
      >
        <Icon />
      </a>
    ));

  return (
    <header className="container hero" id="top">
      <ParticleField mode={mode} />
      <div className="about-section">
        <div className="content">
          <span className="availability">
            <span className="availability-dot" />
            Available for new opportunities
          </span>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="headline-stack">{profile.headline}</p>
          <p className="hero-copy">
            I build reliable, scalable backend systems and clean web
            interfaces. Based in {profile.location}.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in Touch
            </a>
          </div>

          <div className="social_icons">{renderSocialLinks()}</div>
          <div className="mobile_social_icons">{renderSocialLinks()}</div>
        </div>

        <div className="image-wrapper">
          <img src={dp} alt={profile.fullName} />
        </div>
      </div>
    </header>
  );
}

export default Main;
