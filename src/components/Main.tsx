import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LeetCodeIcon from "./LeetCodeIcon";
import ParticleField from "./ParticleField";
import { profile } from "../constants/constants";

import dp from "../assets/images/dp.jpeg";

const socialLinks = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
];

interface MainProps {
  mode?: string;
}

const socialLinkClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-surface text-text-muted transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft hover:text-accent-text [&_svg]:text-[1.25rem]";

function Main({ mode = "dark" }: MainProps) {
  const renderSocialLinks = () =>
    socialLinks.map(({ href, label, Icon }) => (
      <a
        key={label}
        className={socialLinkClass}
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
    <header
      className="relative flex w-full flex-col items-center justify-center"
      id="top"
    >
      <ParticleField mode={mode} />
      <div className="about-section relative z-[2] box-border flex min-h-0 w-full max-w-none flex-col-reverse items-start justify-center gap-7 overflow-hidden bg-cover bg-center bg-no-repeat px-5 pb-14 pt-28 md:min-h-[88vh] md:flex-row md:items-center md:justify-between md:gap-16 md:px-[max(1.25rem,calc((100%-1120px)/2+1.25rem))] md:pb-20 md:pt-36 md:bg-fixed">
        <div className="content relative z-[2] w-full max-w-[640px] text-left md:w-auto">
          <h1 className="mb-2 text-[clamp(2.2rem,9vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-text-strong md:text-[clamp(2.8rem,6vw,4.4rem)] md:leading-[1.05]">
            {profile.name}
          </h1>
          <p className="role mb-1 text-[1.1rem] font-bold text-accent-text md:text-[1.35rem]">
            {profile.role}
          </p>
          <p className="headline-stack mb-4 font-mono text-[0.88rem] leading-[1.5] tracking-[0.02em] text-text-muted md:text-[0.95rem]">
            {profile.headline}
          </p>
          <p className="hero-copy mb-7 max-w-[520px] text-[1rem] leading-[1.7] text-text-muted md:text-[1.05rem]">
            I build reliable, scalable backend systems and clean web interfaces.
            Based in {profile.location}.
          </p>

          <div className="social_icons flex flex-row gap-3 max-md:hidden">
            {renderSocialLinks()}
          </div>
          <div className="mobile_social_icons hidden flex-row gap-3 max-md:flex">
            {renderSocialLinks()}
          </div>
        </div>

        <div className="image-wrapper relative z-[2] shrink-0 before:absolute before:-inset-2.5 before:rounded-full before:border before:border-border before:content-[''] md:before:-inset-4">
          <img
            className="block h-[124px] w-[124px] rounded-full border-4 border-surface object-cover shadow-[0_0_0_1px_var(--border),var(--shadow-lg),0_0_70px_var(--accent-soft)] md:h-[230px] md:w-[230px] lg:h-[300px] lg:w-[300px]"
            src={dp}
            alt={profile.fullName}
          />
        </div>
      </div>
    </header>
  );
}

export default Main;
