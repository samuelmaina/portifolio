import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LeetCodeIcon from "./LeetCodeIcon";
import { profile } from "../constants/constants";
import "../assets/styles/Footer.scss";

function Footer() {
  return (
    <footer>
      <div>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
        <a
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          aria-label="LeetCode"
          title="LeetCode"
        >
          <LeetCodeIcon />
        </a>
      </div>
      <p>
        A portfolio designed & built by{" "}
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
        >
          {profile.name}
        </a>{" "}
        with 💚
      </p>
    </footer>
  );
}

export default Footer;
