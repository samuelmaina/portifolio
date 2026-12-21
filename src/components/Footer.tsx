import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LeetCodeIcon from "./LeetCodeIcon";
import { profile } from "../constants/constants";

const footerIconClass =
  "flex h-[38px] w-[38px] items-center justify-center rounded-full border border-border bg-surface text-text-muted transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft hover:text-accent-text [&_svg]:h-[1.1em] [&_svg]:w-[1.1em] [&_svg]:text-inherit";

function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-[1120px] flex-col items-center gap-3.5 px-5 pb-12 pt-10 text-center">
      <div className="flex gap-2.5">
        <a
          className={footerIconClass}
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          className={footerIconClass}
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
        <a
          className={footerIconClass}
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          aria-label="LeetCode"
          title="LeetCode"
        >
          <LeetCodeIcon />
        </a>
      </div>
      <p className="m-0 text-[0.85rem] text-text-muted">
        A portfolio designed & built by{" "}
        <a
          className="font-semibold text-accent-text"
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
