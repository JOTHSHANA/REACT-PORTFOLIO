import React, { useState } from 'react';
import inventory from '../assets/inventory.webp';
import bakery from '../assets/bakery.webp';
import files from '../assets/files.webp';
import edfn from '../assets/edfn.webp';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import inventoryFrame1 from '../assets/inventory/frame1.webp';
import inventoryFrame2 from '../assets/inventory/frame2.webp';
import inventoryFrame3 from '../assets/inventory/frame3.webp';
import inventoryFrame4 from '../assets/inventory/frame4.webp';
import inventoryFrame5 from '../assets/inventory/frame5.webp';
import inventoryFrame6 from '../assets/inventory/frame6.webp';
import inventoryFrame7 from '../assets/inventory/frame7.webp';
import inventoryFrame8 from '../assets/inventory/frame8.webp';
import bakeryFrame1 from '../assets/bakery/frame1.webp';
import bakeryFrame2 from '../assets/bakery/frame2.webp';
import bakeryFrame3 from '../assets/bakery/frame3.webp';
import bakeryFrame4 from '../assets/bakery/frame4.webp';
import bakeryFrame5 from '../assets/bakery/frame5.webp';
import bakeryFrame6 from '../assets/bakery/frame6.webp';
import bakeryFrame7 from '../assets/bakery/frame7.webp';
import bakeryFrame8 from '../assets/bakery/frame8.webp';
import bakeryFrame9 from '../assets/bakery/frame9.webp';
import bakeryFrame10 from '../assets/bakery/frame10.webp';
import bakeryFrame11 from '../assets/bakery/frame11.webp';
import filesFrame1 from '../assets/files/frame1.webp';
import filesFrame2 from '../assets/files/frame2.webp';
import filesFrame3 from '../assets/files/frame3.webp';
import filesFrame4 from '../assets/files/frame4.webp';
import filesFrame5 from '../assets/files/frame5.webp';
import filesFrame6 from '../assets/files/frame6.webp';
import filesFrame7 from '../assets/files/frame7.webp';
import eLearnFrame1 from '../assets/eLearn/frame1.webp';
import eLearnFrame2 from '../assets/eLearn/frame2.webp';
import eLearnFrame3 from '../assets/eLearn/frame3.webp';
import eLearnFrame4 from '../assets/eLearn/frame4.webp';
import eLearnFrame5 from '../assets/eLearn/frame5.webp';
import eLearnFrame6 from '../assets/eLearn/frame6.webp';
import eLearnFrame7 from '../assets/eLearn/frame7.webp';
import eLearnFrame8 from '../assets/eLearn/frame8.webp';
import edfn1 from '../assets/edfn/ss1.webp';
import edfn2 from '../assets/edfn/ss2.webp';
import edfn3 from '../assets/edfn/ss3.webp';
import edfn4 from '../assets/edfn/ss4.webp';
import edfn5 from '../assets/edfn/ss5.webp';
import eLearn from '../assets/eLearn.webp';
// ADD OR UPDATE THE "liveLink" PROPERTY HERE AS NEEDED
const projectsData = [
    {
        id: 1,
        title: "E-Learning Platform",
        role: "Frontend Developer (React.js)",
        image: eLearn,
        github: "https://github.com/JOTHSHANA/E-LEARNING-PLATFORM",
        liveLink: "https://techlehren-frontend.onrender.com/",
        screenshots: [
            eLearnFrame1,
            eLearnFrame2,
            eLearnFrame3,
            eLearnFrame4,
            eLearnFrame5,
            eLearnFrame6,
            eLearnFrame7,
            eLearnFrame8
        ]
    },
    {
        id: 2,
        title: "Inventory Management System",
        role: "Full Stack Developer (React, Node.js, MySQL)",
        image: inventory,
        github: "https://github.com/Priyadarshan-B/bestshop_update",
        liveLink: "https://app.bestshopsathy.in/",
        screenshots: [
            inventoryFrame1,
            inventoryFrame2,
            inventoryFrame3,
            inventoryFrame4,
            inventoryFrame5,
            inventoryFrame6,
            inventoryFrame7,
            inventoryFrame8
        ]
    },
    {
        id: 3,
        title: "Company Website",
        role: "Frontend Developer (React.js)",
        image: edfn,
        github: "https://github.com/JOTHSHANA/EDFN-TECHNOLOGIES",
        liveLink: "https://www.edfntechnologies.com/",
        screenshots: [
            edfn1,
            edfn2,
            edfn3,
            edfn4,
            edfn5,
        ]
    },
    {
        id: 4,
        title: "Bakery Billing System",
        role: "Full Stack Developer (MERN Stack)",
        image: bakery,
        github: "https://github.com/JOTHSHANA/Bakery",
        liveLink: "",
        screenshots: [
            bakeryFrame1,
            bakeryFrame2,
            bakeryFrame3,
            bakeryFrame4,
            bakeryFrame5,
            bakeryFrame6,
            bakeryFrame7,
            bakeryFrame8,
            bakeryFrame9,
            bakeryFrame10,
            bakeryFrame11
        ]
    },
    {
        id: 5,
        title: "File Management System",
        role: "Full Stack Developer (React, Node.js, MySQL)",
        image: files,
        github: "https://github.com/JOTHSHANA/ShareMonitor",
        liveLink: "",
        screenshots: [
            filesFrame1,
            filesFrame2,
            filesFrame3,
            filesFrame4,
            filesFrame5,
            filesFrame6,
            filesFrame7
        ]
    },
];

function tiltCard(event) {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
}

function resetTilt(event) {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
}

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [enlargedImage, setEnlargedImage] = useState(null);

    const openPopup = (project) => {
        setSelectedProject(project);
    };

    const closePopup = () => {
        setSelectedProject(null);
    };

    const handleEnlarge = (image) => {
        setEnlargedImage(image);
    };

    const closeEnlargePopup = () => {
        setEnlargedImage(null);
    };

    return (
        <div className='projects'>
            <div className='text-area-projects'>
                <p data-aos="flip-up" data-aos-duration="700" data-aos-delay="5" style={{ fontSize: "18px" }}><b>MY PROJECTS</b></p>
                <p data-aos="fade-down" data-aos-duration="700" data-aos-delay="5"><b>__What I Did?__</b></p>
                <div className='page-content'>
                    <div className='grid-container'>
                        {projectsData.map((project, index) => (
                            <article
                                className={`poster-card ${index % 2 === 0 ? 'arch' : 'notch'}`}
                                key={project.id}
                                data-parallax={index % 2 === 0 ? '-0.035' : '0.05'}
                                onMouseMove={tiltCard}
                                onMouseLeave={resetTilt}
                                onClick={() => openPopup(project)}
                            >
                                <span className="poster-index">0{index + 1}</span>
                                <div className="poster-media">
                                    <img className="poster-img" src={project.image} alt="" loading="lazy" decoding="async" />
                                </div>
                                <div className="poster-body">
                                    <p className="project-title">{project.title}</p>
                                    <p className="role">{project.role}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>

            {selectedProject && (
                <Dialog open={!!selectedProject} onClose={closePopup} maxWidth="md" fullWidth disableScrollLock PaperProps={{ className: 'studio-popup' }}>
                    <DialogTitle>
                        {selectedProject.title}
                        <IconButton aria-label="Close" onClick={closePopup} className="studio-popup-close">
                            <CloseIcon />
                        </IconButton>
                    </DialogTitle>
                    <DialogContent>
                        <p className="studio-popup-role">{selectedProject.role}</p>
                        <div className="studio-popup-actions">
                            <a className="button" href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                                View GitHub
                            </a>
                            {selectedProject.liveLink && (
                                <a className="button" href={selectedProject.liveLink} target="_blank" rel="noopener noreferrer">
                                    View live
                                </a>
                            )}
                        </div>
                        <div className="screenshots">
                            {selectedProject.screenshots.map((screenshot, index) => (
                                <div key={index} className="image-popup">
                                    <img
                                        src={screenshot}
                                        alt={`Screenshot ${index + 1}`}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <IconButton className="shot-zoom" aria-label="Enlarge screenshot" onClick={() => handleEnlarge(screenshot)}>
                                        <ZoomInIcon />
                                    </IconButton>
                                </div>
                            ))}
                        </div>
                    </DialogContent>
                </Dialog>
            )}

            {enlargedImage && (
                <Dialog open={!!enlargedImage} onClose={closeEnlargePopup} maxWidth="lg" disableScrollLock PaperProps={{ className: 'studio-lightbox' }}>
                    <IconButton aria-label="Close" onClick={closeEnlargePopup} className="studio-popup-close">
                        <CloseIcon />
                    </IconButton>
                    <img src={enlargedImage} alt="Enlarged screenshot" className="popup-image" decoding="async" />
                </Dialog>
            )}
        </div>
    );
}

export default Projects;