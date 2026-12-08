import React, { Component } from "react";
import { Reveal } from "react-awesome-reveal";

const logoUrls = {
  "React.js": "react/react-original.svg",
  "React Native": "react/react-original.svg",
  "Tailwind CSS": "tailwindcss/tailwindcss-original.svg",
  TypeScript: "typescript/typescript-original.svg",
  "Redux & Redux-Saga": "redux/redux-original.svg",
  "In-App Purchases & Payments": "javascript/javascript-original.svg",
  "REST & GraphQL APIs": "graphql/graphql-plain.svg",
  "Node.js & AWS": "nodejs/nodejs-original.svg",
  "Zoom SDK, Google Fit & HealthKit": "apple/apple-original.svg",
  "Biometrics & SQLite": "sqlite/sqlite-original.svg",
  "Testing & Performance": "jest/jest-plain.svg",
  "GitHub Actions": "githubactions/githubactions-original.svg",
  Git: "git/git-original.svg",
  "Jest & Detox": "jest/jest-plain.svg",
  "Android Studio & Xcode": "androidstudio/androidstudio-original.svg",
  "Firebase & App Center": "firebase/firebase-plain.svg",
  Jira: "jira/jira-original.svg",
  "CI/CD & Release Management": "githubactions/githubactions-original.svg",
};

const logoUrl = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logoUrls[name] || "javascript/javascript-original.svg"}`;

const LogoMarquee = ({ title, subtitle, items, reverse = false }) => {
  const marqueeItems = [...items, ...items];

  return (
    <section className="logo-marquee" aria-label={`${title} technology carousel`}>
      <div className="logo-marquee-heading">
        <div><p className="carousel-eyebrow">{subtitle}</p><h2>{title}</h2></div>
        <span className="marquee-hint">Hover to pause <i className="fa fa-pause" /></span>
      </div>
      <div className={`logo-marquee-window ${reverse ? "is-reverse" : ""}`}>
        <div className="logo-marquee-track">
          {marqueeItems.map((item, index) => (
            <div className="logo-tile" key={`${item.name}-${index}`} tabIndex={index < items.length ? 0 : -1}>
              <img src={logoUrl(item.name)} alt={`${item.name} logo`} loading="lazy" />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

class Resume extends Component {
  // Render a single work / education item
  renderItem = (index, title, subTitle, years, description) => (
    <div key={index}>
      <h3>{title}</h3>
      <p className="info">
        {subTitle} <span>&bull;</span> <em className="date">{years}</em>
      </p>
      <p>{description}</p>
    </div>
  );

  render() {
    const { data } = this.props;
    if (!data) return null;

    return (
      <section id="resume" className="p-5">
        <div className="resume-intro">
          <p className="section-kicker">Experience & toolkit</p>
          <h2>A career built around curiosity.</h2>
          <p>From mobile architecture to polished interfaces, I enjoy turning complex requirements into reliable, human-friendly products.</p>
        </div>
        <Reveal from="bottom" duration={1000}>
          <div className="resume-highlights">
            <div className="resume-highlight-title">
              <p className="section-kicker">Proof of impact</p>
              <h2>Key achievements</h2>
            </div>
            <ul>
              {data.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
          </div>
        </Reveal>
        {/* Work Section */}
        <Reveal from="left" duration={1300}>
          <div className="row work resume-section-row">
            <div className="three columns header-col">
              <h1>
                <span>Work</span>
              </h1>
            </div>
            <div className="nine columns main-col">
              {data.work.map((job, index) =>
                this.renderItem(
                  index,
                  job.company,
                  job.title,
                  job.years,
                  job.description
                )
              )}
            </div>
          </div>
        </Reveal>

        {/* Education Section */}
        <Reveal from="right" duration={1300}>
          <div className="row education resume-section-row">
            <div className="three columns header-col">
              <h1>
                <span>Education</span>
              </h1>
            </div>
            <div className="nine columns main-col">
              <div className="row item">
                <div className="twelve columns">
                  {data.education.map((edu, index) =>
                    this.renderItem(
                      index,
                      edu.school,
                      edu.degree,
                      edu.graduated,
                      edu.description
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Skills & Tools horizontal logo carousels */}
        <Reveal from="left" duration={1300}>
          <div className="logo-marquee-stack">
            <LogoMarquee title="Skills" subtitle="Core capabilities" items={data.skills} />
            <LogoMarquee title="Tools & Technologies" subtitle="Daily toolkit" items={data.tools} reverse />
          </div>
        </Reveal>
        {data.additionalInfo && (
          <Reveal from="bottom" duration={1000}>
            <div className="additional-info">
              <p className="section-kicker">Additional information</p>
              <h2>{data.additionalInfo.title}</h2>
              <p>{data.additionalInfo.description} <a href={data.additionalInfo.url} target="_blank" rel="noreferrer">View on Google Play <i className="fa fa-external-link" /></a></p>
            </div>
          </Reveal>
        )}
      </section>
    );
  }
}

export default Resume;
