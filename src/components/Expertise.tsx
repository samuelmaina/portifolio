import React from "react";
import { skills } from "../constants/constants";
import "../assets/styles/Expertise.scss";

function Expertise() {
  return (
    <section className="section" id="expertise">
      <div className="section-inner skills-container">
        <header className="section-header">
          <span className="section-eyebrow">About</span>
          <h1>Professional Summary</h1>
        </header>

        <div className="summary-copy">
          <p className="lead">
            Samuel Maina is a results-driven Mid-Level Software Engineer with 4
            years of experience building scalable, high-performance applications
            across healthcare, fintech, IoT, and open-source machine learning.
            Expertise in Spring Boot, Node.js, React.js and Apache Kafka across
            AWS and Azure cloud environments.
          </p>
          <p className="lead lead--muted">
            Passionate about clean architecture and good software engineering
            principles and practices such as Test-Driven Development (TDD) and
            SOLID. Uses simple solutions to solve complex problems and is
            committed to delivering reliable, user-centric software.
          </p>
        </div>

        <div className="skills-groups">
          {skills.map((group) => (
            <div key={group.category} className="skill-group">
              <h3 className="chip-title">{group.category}</h3>
              <div className="flex-chips">
                {group.items.map((label) => (
                  <span key={label} className="chip">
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
