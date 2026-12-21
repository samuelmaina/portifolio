import React from "react";
import { skills } from "../constants/constants";

function Expertise() {
  return (
    <section className="section w-full px-5 py-14 md:py-24" id="expertise">
      <div className="section-inner mx-auto flex w-full max-w-[1120px] flex-col text-left">
        <header className="section-header mb-8 max-w-[720px] md:mb-12">
          <span className="section-eyebrow mb-3 inline-block text-[0.78rem] font-bold uppercase tracking-[0.14em] text-accent-text">
            About
          </span>
          <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-text-strong">
            Professional Summary
          </h1>
        </header>

        <div className="summary-copy mb-10 max-w-[860px]">
          <p className="lead mb-4 text-[1rem] leading-[1.75] text-text md:text-[1.06rem]">
            Samuel Maina is a results-driven Mid-Level Software Engineer with 4
            years of experience building scalable, high-performance applications
            across healthcare, fintech, IoT, and open-source machine learning.
            Expertise in Spring Boot, Node.js, React.js and Apache Kafka across
            AWS and Azure cloud environments.
          </p>
          <p className="lead lead--muted text-[1rem] leading-[1.75] text-text-muted md:text-[1.06rem]">
            Passionate about clean architecture and good software engineering
            principles and practices such as Test-Driven Development (TDD) and
            SOLID. Uses simple solutions to solve complex problems and is
            committed to delivering reliable, user-centric software.
          </p>
        </div>

        <div className="skills-groups grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.category}
              className="skill-group rounded-md border border-border bg-surface p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-accent md:p-6"
            >
              <h3 className="chip-title mb-4 flex items-center gap-2 text-[0.95rem] font-bold text-text-strong before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-accent before:content-['']">
                {group.category}
              </h3>
              <div className="flex-chips flex flex-wrap items-center gap-2 leading-[1.6]">
                {group.items.map((label) => (
                  <span
                    key={label}
                    className="chip inline-flex max-w-full items-center whitespace-normal break-words rounded-full border border-border bg-surface-2 px-3 py-1.5 font-mono text-[0.8rem] leading-[1.45] text-text transition duration-200 hover:-translate-y-px hover:border-accent hover:bg-accent-soft hover:text-accent-text"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
