import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import "../assets/styles/Timeline.scss";
import { education } from "../constants/constants";

function Education() {
  return (
    <section id="education" className="section">
      <div className="section-inner items-container">
        <header className="section-header">
          <span className="section-eyebrow">Academic background</span>
          <h1>Education</h1>
        </header>

        <div className="education-list">
          {education.map((item, index) => (
            <article className="education-card" key={index}>
              <div className="education-icon">
                <FontAwesomeIcon icon={faGraduationCap} />
              </div>
              <div className="education-body">
                <div className="education-top">
                  <div>
                    <h3>{item.title}</h3>
                    <p className="education-school">{item.subtitle}</p>
                  </div>
                  <span className="education-date">{item.date}</span>
                </div>
                <ul>
                  {item.description.map((desc, i) => (
                    <li
                      key={i}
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
