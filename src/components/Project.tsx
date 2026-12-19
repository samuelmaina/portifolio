import React, { useRef, useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import "../assets/styles/Project.scss";
import { projects } from "../constants/constants";

const emphasizeSkills = (description: string, skills: string[]): string => {
  skills.forEach((skill) => {
    const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escapedSkill})`, "gi");
    description = description.replace(regex, "<strong>$1</strong>");
  });
  return description;
};

const Project: React.FC = () => {
  const [activeImageIndex, setActiveImageIndex] = useState<{
    [key: number]: number;
  }>({});
  const touchStartX = useRef<number | null>(null);

  const goToSlide = (projectId: number, total: number, nextIndex: number) => {
    const wrapped = (nextIndex + total) % total;
    setActiveImageIndex((prev) => ({ ...prev, [projectId]: wrapped }));
  };

  return (
    <section className="section section--soft" id="projects">
      <div className="section-inner projects-container">
        <header className="section-header">
          <span className="section-eyebrow">Selected work</span>
          <h1>Projects</h1>
          <p className="section-subtitle">
            A selection of products and systems I have designed and built.
          </p>
        </header>

        <div
          className={`projects-grid ${
            projects.length === 1 ? "single-project-grid" : ""
          }`}
        >
          {projects.map((project) => {
            const totalImages = project.images.length;
            const currentImgIndex = activeImageIndex[project.id] || 0;

            return (
              <article
                className={`project ${
                  projects.length === 1 ? "featured-project" : ""
                }`}
                key={project.id}
              >
                <div className="project-media">
                  <div
                    className="project-slider"
                    role="region"
                    aria-roledescription="carousel"
                    aria-label={`${project.title} screenshots`}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (totalImages <= 1) return;
                      if (e.key === "ArrowRight") {
                        e.preventDefault();
                        goToSlide(project.id, totalImages, currentImgIndex + 1);
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        goToSlide(project.id, totalImages, currentImgIndex - 1);
                      }
                    }}
                    onTouchStart={(e) => {
                      touchStartX.current = e.touches[0].clientX;
                    }}
                    onTouchEnd={(e) => {
                      if (touchStartX.current === null || totalImages <= 1)
                        return;
                      const deltaX =
                        e.changedTouches[0].clientX - touchStartX.current;
                      touchStartX.current = null;
                      if (Math.abs(deltaX) > 40) {
                        goToSlide(
                          project.id,
                          totalImages,
                          deltaX < 0
                            ? currentImgIndex + 1
                            : currentImgIndex - 1
                        );
                      }
                    }}
                  >
                    <div className="slider-viewport">
                      <div
                        className="slider-track"
                        style={{
                          transform: `translateX(-${currentImgIndex * 100}%)`,
                        }}
                      >
                        {project.images.map((img, idx) => (
                          <div className="slider-slide" key={idx}>
                            <a
                              href={project.visit || project.source}
                              target="_blank"
                              rel="noreferrer"
                              className="main-image-link"
                              tabIndex={idx === currentImgIndex ? 0 : -1}
                            >
                              <img
                                src={img}
                                className="main-preview"
                                alt={`${project.title} screenshot ${idx + 1}`}
                              />
                            </a>
                          </div>
                        ))}
                      </div>

                      {totalImages > 1 && (
                        <>
                          <button
                            type="button"
                            className="slider-arrow slider-arrow--prev"
                            onClick={() =>
                              goToSlide(
                                project.id,
                                totalImages,
                                currentImgIndex - 1
                              )
                            }
                            aria-label="Previous slide"
                          >
                            <ChevronLeftIcon />
                          </button>
                          <button
                            type="button"
                            className="slider-arrow slider-arrow--next"
                            onClick={() =>
                              goToSlide(
                                project.id,
                                totalImages,
                                currentImgIndex + 1
                              )
                            }
                            aria-label="Next slide"
                          >
                            <ChevronRightIcon />
                          </button>
                          <div className="slider-counter" aria-live="polite">
                            {currentImgIndex + 1} / {totalImages}
                          </div>
                        </>
                      )}
                    </div>

                    {totalImages > 1 && (
                      <div className="slider-dots">
                        {project.images.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`slider-dot ${
                              idx === currentImgIndex ? "active" : ""
                            }`}
                            onClick={() =>
                              goToSlide(project.id, totalImages, idx)
                            }
                            aria-label={`Go to slide ${idx + 1}`}
                            aria-current={
                              idx === currentImgIndex ? "true" : undefined
                            }
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {totalImages > 1 && (
                    <div className="project-thumbnails">
                      {project.images.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`thumb-btn ${
                            idx === currentImgIndex ? "active" : ""
                          }`}
                          onClick={() => goToSlide(project.id, totalImages, idx)}
                          aria-label={`View screenshot ${idx + 1}`}
                        >
                          <img src={img} alt={`Thumbnail ${idx + 1}`} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href={project.visit || project.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h2>{project.title}</h2>
                </a>
                <ul>
                  {project.description.map((desc, index) => (
                    <li
                      key={index}
                      dangerouslySetInnerHTML={{
                        __html: emphasizeSkills(desc, project.skills),
                      }}
                    ></li>
                  ))}
                </ul>
                <div className="tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="skills">
                  <strong>Key Competencies:</strong>
                  {project.skills.map((skill, index) => (
                    <span key={index} className="skill">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="links">
                  {project.source && (
                    <a href={project.source} target="_blank" rel="noreferrer">
                      Source Code
                    </a>
                  )}
                  {project.visit && (
                    <a href={project.visit} target="_blank" rel="noreferrer">
                      Visit Project
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
