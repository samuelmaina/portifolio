import React from "react";
import Chip from "@mui/material/Chip";
import { skills } from "../constants/constants";
import "../assets/styles/Expertise.scss";

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Professional Summary</h1>
        <div>
          <h3>
            Samuel Maina is a results-driven Mid-Level Software Engineer
            with 4 years of experience building scalable, high-performance
            applications across healthcare, fintech, IoT, and open-source
            machine learning. Expertise in Spring Boot, Node.js, React.js and
            Apache Kafka across
            AWS and Azure cloud environments.
          </h3>
          <h3>
            Passionate about clean architecture, Good Software Engineering Principles and Practices (such as Test-Driven Development (TDD), SOLID), 
            Uses simple solutions to solve complex problems and committed to delivering reliable, user-centric software.
          </h3>
          {skills.map((group) => (
            <div key={group.category} className="flex-chips">
              <span className="chip-title">{group.category}:</span>
              {group.items.map((label) => (
                <Chip key={label} className="chip" label={label} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expertise;
