import React from "react";
import "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "../assets/styles/Timeline.scss";
import { timeline } from "../constants/constants";

function Timeline() {
  return (
    <section id="history" className="section section--soft">
      <div className="section-inner items-container">
        <header className="section-header">
          <span className="section-eyebrow">Career</span>
          <h1>Experience</h1>
        </header>

        <VerticalTimeline>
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
              dateClassName="timeline-date"
              iconStyle={{
                background: "var(--accent)",
                color: "var(--on-accent)",
              }}
              icon={<FontAwesomeIcon icon={faBriefcase} />}
            >
              <h3 className="vertical-timeline-element-title">
                {experience.title}
              </h3>
              <h4 className="vertical-timeline-element-subtitle">
                {experience.subtitle}
              </h4>
              <ul>
                {experience.description.map((desc, i) => (
                  <li
                    key={i}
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
