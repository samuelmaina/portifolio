import React, { useRef, useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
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
    <section
      className="section section--soft w-full bg-bg-soft px-5 py-14 md:py-24"
      id="projects"
    >
      <div className="section-inner projects-container mx-auto flex w-full max-w-[1120px] flex-col items-center justify-center text-left">
        <header className="section-header mb-8 max-w-[720px] md:mb-12">
          <span className="section-eyebrow mb-3 inline-block text-[0.78rem] font-bold uppercase tracking-[0.14em] text-accent-text">
            Selected work
          </span>
          <h1 className="m-0 text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-text-strong">
            Projects
          </h1>
          <p className="section-subtitle mt-3 text-[1.02rem] leading-[1.65] text-text-muted">
            A selection of products and systems I have designed and built.
          </p>
        </header>

        <div
          className={`projects-grid grid w-full grid-cols-1 gap-5 md:gap-7 ${
            projects.length === 1
              ? "single-project-grid mx-auto max-w-[1040px]"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {projects.map((project) => {
            const totalImages = project.images.length;
            const currentImgIndex = activeImageIndex[project.id] || 0;

            return (
              <article
                className={`project flex flex-col rounded-lg border border-border bg-surface p-5 text-left shadow-md transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg md:p-7 ${
                  projects.length === 1 ? "featured-project" : ""
                }`}
                key={project.id}
              >
                <div className="project-media mb-6 flex flex-col gap-3.5">
                  <div
                    className="project-slider outline-none focus-visible:[&_.slider-viewport]:shadow-[0_0_0_3px_var(--accent-soft)]"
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
                    <div className="slider-viewport relative overflow-hidden rounded-md border border-border bg-bg-soft">
                      <div
                        className="slider-track flex transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                        style={{
                          transform: `translateX(-${currentImgIndex * 100}%)`,
                        }}
                      >
                        {project.images.map((img, idx) => (
                          <div
                            className="slider-slide flex min-w-full flex-[0_0_100%] items-center justify-center"
                            key={idx}
                          >
                            <a
                              href={project.visit || project.source}
                              target="_blank"
                              rel="noreferrer"
                              className="main-image-link flex w-full items-center justify-center"
                              tabIndex={idx === currentImgIndex ? 0 : -1}
                            >
                              <img
                                src={img}
                                className="main-preview block h-[250px] w-full rounded-none object-contain sm:h-[440px]"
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
                            className="slider-arrow slider-arrow--prev absolute left-2 top-1/2 z-[2] flex h-[34px] w-[34px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[rgba(10,15,28,0.72)] text-white backdrop-blur-[6px] transition duration-200 hover:scale-[1.06] hover:bg-accent sm:left-3 sm:h-10 sm:w-10 [&_svg]:text-[1.5rem] [&_svg]:text-white"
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
                            className="slider-arrow slider-arrow--next absolute right-2 top-1/2 z-[2] flex h-[34px] w-[34px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[rgba(10,15,28,0.72)] text-white backdrop-blur-[6px] transition duration-200 hover:scale-[1.06] hover:bg-accent sm:right-3 sm:h-10 sm:w-10 [&_svg]:text-[1.5rem] [&_svg]:text-white"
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
                          <div
                            className="slider-counter absolute bottom-3 right-3 z-[2] rounded-full bg-[rgba(10,15,28,0.75)] px-2.5 py-1 text-[0.78rem] font-semibold tracking-[0.03em] text-white backdrop-blur-[6px]"
                            aria-live="polite"
                          >
                            {currentImgIndex + 1} / {totalImages}
                          </div>
                        </>
                      )}
                    </div>

                    {totalImages > 1 && (
                      <div className="slider-dots mt-3 flex items-center justify-center gap-2">
                        {project.images.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`slider-dot h-[9px] cursor-pointer rounded-full border-none bg-border-strong p-0 transition-all duration-200 hover:bg-accent ${
                              idx === currentImgIndex
                                ? "active w-6 bg-accent"
                                : "w-[9px]"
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
                    <div className="project-thumbnails flex flex-wrap justify-center gap-2.5">
                      {project.images.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`thumb-btn flex h-[38px] w-14 cursor-pointer items-center justify-center overflow-hidden rounded-[10px] border-2 bg-transparent p-0.5 transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:opacity-100 sm:h-[50px] sm:w-[76px] ${
                            idx === currentImgIndex
                              ? "active border-accent opacity-100 shadow-[0_0_0_3px_var(--accent-soft)]"
                              : "border-transparent opacity-65"
                          }`}
                          onClick={() => goToSlide(project.id, totalImages, idx)}
                          aria-label={`View screenshot ${idx + 1}`}
                        >
                          <img
                            className="m-0 h-full w-full rounded-md object-cover"
                            src={img}
                            alt={`Thumbnail ${idx + 1}`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  className="group"
                  href={project.visit || project.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h2 className="m-0 mb-3.5 text-[1.6rem] font-bold tracking-[-0.01em] text-text-strong transition-colors duration-200 group-hover:text-accent">
                    {project.title}
                  </h2>
                </a>
                <ul className="m-0 mb-5 list-none pl-0">
                  {project.description.map((desc, index) => (
                    <li
                      key={index}
                      className="relative mb-2.5 pl-5 leading-[1.65] text-text-muted before:absolute before:left-0 before:top-0 before:text-[1.35rem] before:leading-[1.3] before:text-accent before:content-['•'] [&_strong]:font-semibold [&_strong]:text-text-strong"
                      dangerouslySetInnerHTML={{
                        __html: emphasizeSkills(desc, project.skills),
                      }}
                    ></li>
                  ))}
                </ul>
                <div className="tags mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="tag rounded-md border border-border bg-accent-soft px-2.5 py-1 font-mono text-[0.78rem] font-semibold text-accent-text"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="skills mb-5 flex flex-wrap items-center gap-2">
                  <strong className="mr-1 text-[0.9rem] text-text-strong">
                    Key Competencies:
                  </strong>
                  {project.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="skill rounded-md border border-border bg-surface-2 px-2.5 py-1 text-[0.8rem] font-medium text-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="links mt-auto flex flex-wrap gap-3 border-t border-border pt-4">
                  {project.source && (
                    <a
                      className="inline-flex w-full items-center justify-center rounded-[10px] bg-accent px-5 py-2.5 text-center text-[0.9rem] font-semibold text-on-accent transition duration-200 hover:-translate-y-0.5 hover:bg-accent-strong hover:text-on-accent sm:w-auto"
                      href={project.source}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source Code
                    </a>
                  )}
                  {project.visit && (
                    <a
                      className="inline-flex w-full items-center justify-center rounded-[10px] bg-accent px-5 py-2.5 text-center text-[0.9rem] font-semibold text-on-accent transition duration-200 hover:-translate-y-0.5 hover:bg-accent-strong hover:text-on-accent sm:w-auto"
                      href={project.visit}
                      target="_blank"
                      rel="noreferrer"
                    >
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
