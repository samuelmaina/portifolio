import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LeetCodeIcon from "./LeetCodeIcon";
import { profile } from "../constants/constants";
import "../assets/styles/Main.scss";

import dp from "../assets/images/dp.jpeg";

const socialLinks = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
];

function Main() {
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
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={dp} alt={profile.fullName} />
        </div>
        <div className="content">
          <div className="social_icons">{renderSocialLinks()}</div>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
          <p className="headline-stack">{profile.headline}</p>

          <div className="mobile_social_icons">{renderSocialLinks()}</div>
        </div>
      </div>
    </div>
  );
}

export default Main;
