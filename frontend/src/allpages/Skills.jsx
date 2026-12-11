import React from 'react';
import './content.css'; // Make sure to import the CSS file
import java from '../assets/java.webp';
import c_lang from '../assets/c_lang.webp'; // Add C image
import html from '../assets/html.webp'; // Add image path for HTML
import css from '../assets/css.webp'; // Add image path for CSS
import js from '../assets/js.webp'; // Add image path for JavaScript
import react from '../assets/react.webp'; // Add image path for React.js
import node from '../assets/node.webp'; // Add image path for Node.js
import express from '../assets/express.webp'; // Add image path for Express.js
import mysql from '../assets/mysql.webp'; // Add image path for MySQL
import git from '../assets/git.webp'; // Add image path for Git
import github from '../assets/github.webp'; // Add image path for GitHub
import linux from '../assets/linux.webp'; // Add image path for Linux

const skillsImages = {
    Java: java,
    "C Language": c_lang,
    HTML: html,
    CSS: css,
    JavaScript: js,
    "React JS": react,
    "Node JS": node,
    "Express JS": express,
    MySql: mysql,
    Git: git,
    GitHub: github,
    Linux: linux,
};

const imageForSkill = (name) => {
    if (skillsImages[name]) return skillsImages[name];
    const match = Object.keys(skillsImages).find((key) => key.toLowerCase() === name.toLowerCase());
    return match ? skillsImages[match] : '';
};

const skillsData = [
    { name: 'C Language', percentage: 85 },
    { name: 'Java', percentage: 80 },
    { name: 'HTML', percentage: 95 },
    { name: 'CSS', percentage: 95 },
    { name: 'JavaScript', percentage: 80 },
    { name: 'React JS', percentage: 90 },
    { name: 'Node JS', percentage: 80 },
    { name: 'Express JS', percentage: 90 },
    { name: 'MySql', percentage: 90 },
    { name: 'Git', percentage: 90 },
    { name: 'GitHub', percentage: 90 },
    { name: 'Linux', percentage: 60 },
];

function tiltCard(event) {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
}

function resetTilt(event) {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
}

function Skills() {
    return (
        <div className='skills'>
            <div className='text-area-skills'>
                <p data-aos="fade-up" data-aos-duration="700" data-aos-delay="5" style={{ fontSize: "18px" }}>
                    <b>MY SKILLS</b>
                </p>
                <p data-aos="fade-down" data-aos-duration="700" data-aos-delay="5">
                    <b>__What I Know?__</b>
                </p>
                <div className='page-content'>
                    <section className="skillss">
                        <ul className="skill-grid">
                            {skillsData.map((skill, index) => (
                                <li
                                    key={skill.name}
                                    className={`skill-tile shape-${index % 3}`}
                                    data-parallax={index % 2 === 0 ? '0.045' : '-0.04'}
                                    onMouseMove={tiltCard}
                                    onMouseLeave={resetTilt}
                                >
                                    <div className="skill-orb" style={{ '--p': skill.percentage }}>
                                        <svg viewBox="0 0 36 36" className="skill-ring" aria-hidden="true">
                                            <path className="ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                            <path className="ring-fg" strokeDasharray={`${skill.percentage}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                        </svg>
                                        <img width="54" height="54" loading="lazy" decoding="async" src={imageForSkill(skill.name)} alt="" />
                                    </div>
                                    <span className="skill-name">{skill.name}</span>
                                    <span className="skill-pct">{skill.percentage}%</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Skills;
