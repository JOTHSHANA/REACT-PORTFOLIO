import React from 'react'
import GitHubIcon from '@mui/icons-material/GitHub';
import TelegramIcon from '@mui/icons-material/Telegram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import home from '../assets/home-portrait.png';

function Home() {
  const openAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="home atelier">
      <div className="atelier-marks" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      <div className="atelier-sheet">
        <div className="atelier-rail" aria-hidden="true">
          <b>01</b>
          <i />
          <span>Opening</span>
        </div>

        <div className="atelier-copy">
          <p className="atelier-kicker">
            <span>Portfolio</span>
            <span className="atelier-gem" />
            <span>2026</span>
          </p>
          <h1 className="atelier-title">I&apos;m Jothshana</h1>
          <svg className="atelier-stroke" viewBox="0 0 320 28" aria-hidden="true">
            <path d="M4 16 C 36 6, 62 22, 98 14 S 160 4, 198 15 250 22, 316 10" />
          </svg>
          <p className="atelier-lead">A web developer who builds calm, fast interfaces.</p>
          <div className="atelier-links">
            <a href="https://github.com/JOTHSHANA" target="_blank" rel="noopener noreferrer">
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a href="https://t.me/+917306176900" target="_blank" rel="noopener noreferrer">
              <TelegramIcon />
              <span>Telegram</span>
            </a>
            <a href="https://www.linkedin.com/in/jothshana" target="_blank" rel="noopener noreferrer">
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <figure className="atelier-portrait">
          <div className="atelier-arch">
            <img
              className="atelier-img"
              src={home}
              alt="Jothshana"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="atelier-seal" aria-hidden="true"><span>JS</span></div>
          <figcaption>
            <span>Fig. 01</span>
            <strong>Studio, 2026</strong>
          </figcaption>
        </figure>
      </div>

      <button type="button" className="atelier-scroll" onClick={openAbout}>
        <span>Enter</span>
        <i />
      </button>
    </div>
  )
}

export default Home
