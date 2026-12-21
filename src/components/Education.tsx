import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import { education } from "../constants/constants";

function Education() {
  return (
    <section id="education" className="section w-full px-5 py-14 md:py-24">
      <div className="section-inner items-container mx-auto flex w-full max-w-[1120px] flex-col text-left">
        <header className="section-header mb-8 max-w-[720px] md:mb-12">
          <span className="section-eyebrow mb-3 inline-block text-[0.78rem] font-bold uppercase tracking-[0.14em] text-accent-text">
            Academic background
          </span>
          <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-text-strong">
            Education
          </h1>
        </header>

        <div className="education-list flex flex-col gap-4">
          {education.map((item, index) => (
            <article
              className="education-card flex flex-col gap-4 rounded-lg border border-border bg-surface p-5 shadow-md transition duration-200 hover:-translate-y-0.5 hover:border-accent md:flex-row md:gap-6 md:p-7"
              key={index}
            >
              <div className="education-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text md:h-[52px] md:w-[52px] md:rounded-[14px] [&_svg]:text-[1.3rem]">
                <FontAwesomeIcon icon={faGraduationCap} />
              </div>
              <div className="education-body min-w-0 flex-1">
                <div className="education-top mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="m-0 mb-1 text-[1.2rem] font-bold text-text-strong">
                      {item.title}
                    </h3>
                    <p className="education-school m-0 text-[0.95rem] font-medium text-text-muted">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="education-date inline-flex items-center whitespace-nowrap rounded-full bg-accent-soft px-3 py-1 text-[0.78rem] font-semibold text-accent-text">
                    {item.date}
                  </span>
                </div>
                <ul className="m-0 list-disc pl-5">
                  {item.description.map((desc, i) => (
                    <li
                      key={i}
                      className="mb-1 text-[0.95rem] leading-[1.65] text-text-muted last:mb-0 [&_strong]:font-semibold [&_strong]:text-text-strong"
                      dangerouslySetInnerHTML={{ __html: desc }}
                    />
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
