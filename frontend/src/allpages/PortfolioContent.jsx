import React, { useEffect } from 'react';
import './content.css';

import Home from './Home';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Certificates from './Certificates';
import Contacts from './Contacts';
import TopNav from '../components/TopNav';

function PortfolioContent() {
    useEffect(() => {
        const scroller = document.querySelector('.scroll-div');
        if (!scroller) return undefined;

        const onScroll = () => {
            const y = scroller.scrollTop;
            const view = scroller.getBoundingClientRect();
            const mid = view.top + view.height / 2;
            document.documentElement.style.setProperty('--parallax', `${y}px`);
            scroller.querySelectorAll('[data-parallax]').forEach((element) => {
                const speed = Number(element.dataset.parallax) || 0;
                const rect = element.getBoundingClientRect();
                const delta = rect.top + rect.height / 2 - mid;
                const shift = Math.max(-24, Math.min(24, delta * speed));
                element.style.setProperty('--py', `${shift}px`);
            });
        };

        onScroll();
        scroller.addEventListener('scroll', onScroll, { passive: true });
        return () => scroller.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className='total-content'>
            <div className='top-component'>
                <TopNav />
            </div>
            <div id="home">
                <Home />
            </div>
            <hr />
            <div id="about">
                <About />
            </div>
            <hr />
            <div id="skills">
                <Skills />
            </div>
            <hr />
            <div id="projects">
                <Projects />
            </div>
            <hr />
            <div id="certificates">
                <Certificates />
            </div>
            <hr />
            <div id="contacts">
                <Contacts />
            </div>
        </div>
    );
}

export default PortfolioContent;
