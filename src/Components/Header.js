import { useState, useEffect } from "react";
import { Reveal } from "react-awesome-reveal";

const Header = ({ data }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  // Typing effect states
  const content =
    data?.description || "I want to display this text word by word";
  const words = content.split(" ");
  const [displayText, setDisplayText] = useState("");
  const [currentWord, setCurrentWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (wordIndex < words.length) {
      if (charIndex < words[wordIndex].length) {
        const timeout = setTimeout(() => {
          setCurrentWord((prev) => prev + words[wordIndex][charIndex]);
          setCharIndex(charIndex + 1);
        }, 100); // typing speed
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setDisplayText((prev) => prev + currentWord + " ");
          setCurrentWord("");
          setWordIndex(wordIndex + 1);
          setCharIndex(0);
        }, 400); // pause between words
        return () => clearTimeout(timeout);
      }
    }
  }, [charIndex, wordIndex, words, currentWord]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!data) return null; // ✅ moved AFTER hooks

  const { github, name } = data;
  return (
    <header id="home" className={`hero ${isScrolled ? "hero-scrolled" : ""}`}>
      {/* <ParticlesBg type="custom" config={config} bg={true} /> */}

      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <nav id="nav-wrap" className="site-nav">
        <a className="mobile-btn" href="#nav-wrap" title="Show navigation">
          Show navigation
        </a>
        <a className="mobile-btn" href="#home" title="Hide navigation">
          Hide navigation
        </a>

        <ul id="nav" className="nav">
          <li className="current">
            <a className="smoothscroll" href="#home">
              Home
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#about">
              About
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#resume">
              Resume
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#portfolio">
              Works
            </a>
          </li>
        </ul>
      </nav>

      <div className="row banner">
        <div className="banner-text">
          <p className="hero-eyebrow"><span className="status-dot" /> Available for new opportunities</p>
          <Reveal from="bottom">
            <h1 className="responsive-headline">{name}</h1>
          </Reveal>
          <Reveal from="bottom" duration={1200}>
            <h3>
              {displayText}
              {currentWord}
              <span className="cursor">{ currentWord.length !== 0 && `|`}</span>
            </h3>
          </Reveal>
          <hr />
          <Reveal from="bottom" duration={2000}>
            <ul className="social">
              <a
                href="#portfolio"
                className="smoothscroll button btn project-btn"
              >
                <i className="fa fa-book"></i>Project
              </a>
              <a href={github} className="button btn github-btn">
                <i className="fa fa-github"></i>Github
              </a>
            </ul>
          </Reveal>
          <div className="hero-scroll-hint">Scroll to explore <span>↓</span></div>
        </div>
      </div>

      <p className="scrolldown">
        <a className="smoothscroll" href="#about">
          <i className="icon-down-circle"></i>
        </a>
      </p>
    </header>
  );
};

export default Header;
