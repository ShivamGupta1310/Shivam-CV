import React, { useEffect, useState } from "react";
import { Reveal } from "react-awesome-reveal";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

const Portfolio = ({ data }) => {
  const [show, setShow] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const projects = data?.projects || [];
  const total = projects.length;

  useEffect(() => {
    if (!total || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  if (!data) return null;

  const handleShow = (project) => {
    setSelectedProject(project);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedProject(null);
  };

  const previousProject = () => setActiveIndex((current) => (current - 1 + total) % total);
  const nextProject = () => setActiveIndex((current) => (current + 1) % total);
  const getRelativePosition = (index) => {
    let position = index - activeIndex;
    if (position > total / 2) position -= total;
    if (position < -total / 2) position += total;
    return Math.max(-2, Math.min(2, position));
  };

  return (
    <section id="portfolio">
      <Reveal from="left" duration={1000}>
        <div className="row p-5">
          <div className="twelve columns collapsed">
            <div className="portfolio-heading">
              <div>
                <p className="section-kicker">Selected work</p>
                <h1>Projects that move ideas forward.</h1>
              </div>
              <span className="portfolio-counter">{String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
            </div>
            <div
              className="project-carousel"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
              }}
              role="region"
              aria-label="Project carousel"
            >
              <div className="project-carousel-stage" style={{ "--project-total": total }}>
                <div className="project-carousel-track" style={{ "--project-rotation": `${-(activeIndex * (360 / total))}deg` }}>
                  {projects.map((project, index) => {
                    const projectImage = "images/portfolio/" + project.image;
                    const relativePosition = getRelativePosition(index);
                    return (
                  <button
                    type="button"
                    key={index}
                    onClick={() => handleShow(project)}
                    aria-label={`View ${project.title} project details`}
                    className={`project-card project-carousel-card project-position-${relativePosition} ${index === activeIndex ? "is-active" : ""}`}
                  >
                    <div className="project-shine" aria-hidden="true" />
                    <img src={(project.image && projectImage) || project.logo} alt={project.title} />
                    <div className="project-card-content">
                      <p className="project-index">0{index + 1} / 0{total}</p>
                      <h2>{project.title}</h2>
                      <p>{project.frontend} <span>•</span> {project.backend}</p>
                      <span className="project-link">View case study <i className="fa fa-arrow-right" /></span>
                    </div>
                  </button>
                    );
                  })}
                </div>
              </div>
              <div className="project-carousel-controls">
                <button type="button" onClick={previousProject} aria-label="Previous project"><i className="fa fa-arrow-left" /></button>
                <span>{isPaused ? "Paused" : "Auto rotating"}</span>
                <button type="button" onClick={nextProject} aria-label="Next project"><i className="fa fa-arrow-right" /></button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Modal for selected project */}
      {selectedProject && (
        <Modal show={show} onHide={handleClose} centered size="lg">
          <Modal.Header closeButton>
            <Modal.Title>{selectedProject.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="workList">
            {/* <div className="text-center mb-3">
              <img
                height={"150px"}
                width={"200px"}
                src={"images/portfolio/" + selectedProject.image}
                alt={selectedProject.title}
                style={{ maxWidth: "100%", borderRadius: "8px" }}
              />
            </div> */}
            <p>
              Frontend: {selectedProject.frontend} <br />
              Backend: {selectedProject.backend}
            </p>
            <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
              {selectedProject.points?.map((point, idx) => (
                <li key={idx} className="workBulletItem">
                  {point}
                </li>
              ))}
            </ul>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </section>
  );
};

export default Portfolio;
