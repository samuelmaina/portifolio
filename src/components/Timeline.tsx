import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { timeline } from "../constants/constants";

function Timeline() {
  return (
    <section
      id="history"
      className="section section--soft w-full bg-bg-soft px-5 py-14 md:py-24"
    >
      <div className="section-inner items-container mx-auto flex w-full max-w-[1120px] flex-col text-left">
        <header className="section-header mb-8 max-w-[720px] md:mb-12">
          <span className="section-eyebrow mb-3 inline-block text-[0.78rem] font-bold uppercase tracking-[0.14em] text-accent-text">
            Career
          </span>
          <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-text-strong">
            Experience
          </h1>
        </header>

        <VerticalTimeline className="[&::before]:!w-[3px] [&::before]:!bg-border-strong">
          {timeline.map((experience, index) => (
            <VerticalTimelineElement
              key={index}
              className="vertical-timeline-element--work"
              contentStyle={{
                background: "var(--surface)",
                color: "var(--text)",
                boxShadow: "var(--shadow-md)",
                borderRadius: "var(--radius-md)",
              }}
              contentArrowStyle={{
                borderRight: "7px solid var(--surface)",
              }}
              date={experience.date}
              dateClassName="!text-text-muted !text-[0.85rem] md:!text-[0.9rem] !font-semibold !opacity-100 !px-2"
              iconStyle={{
                background: "var(--accent)",
                color: "var(--on-accent)",
                boxShadow: "0 0 0 4px var(--bg-soft), var(--shadow-sm)",
              }}
              icon={<FontAwesomeIcon icon={faBriefcase} className="!text-[1rem]" />}
            >
              <h3 className="vertical-timeline-element-title m-0 mb-1 text-[1.08rem] font-bold leading-[1.3] text-text-strong md:text-[1.2rem]">
                {experience.title}
              </h3>
              <h4 className="vertical-timeline-element-subtitle m-0 mb-3 text-[0.92rem] font-semibold leading-[1.4] text-accent-text md:text-[0.95rem]">
                {experience.subtitle}
              </h4>
              <ul className="m-0 list-disc pl-5">
                {experience.description.map((desc, i) => (
                  <li
                    key={i}
                    className="mb-2 text-[0.92rem] leading-[1.6] break-words text-text-muted last:mb-0 md:text-[0.95rem] md:leading-[1.65] [&_strong]:font-semibold [&_strong]:text-text-strong"
                    dangerouslySetInnerHTML={{ __html: `${desc}` }}
                  />
                ))}
              </ul>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
}

export default Timeline;
