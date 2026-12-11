import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './content.css';
import basicsOfPPython from '../assets/basicsOfPython.webp';
import pyFundamentals from '../assets/pyFundamentals.webp';
import sd from '../assets/sd.webp';
import oracle from '../assets/oracle.webp';
import madurai from '../assets/madurai.webp';
import ardinnovate from '../assets/ardinnovate.webp';
import internshipCertificate from '../assets/internship.webp';
import webDev from '../assets/webdev.webp';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import CloseIcon from '@mui/icons-material/Close';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { IconButton, Dialog } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import WorkIcon from '@mui/icons-material/Work';

const arrowButtonSx = (side) => ({
    position: 'absolute',
    top: 99,
    zIndex: 2,
    left: side === 'left' ? 0 : 'auto',
    right: side === 'right' ? 0 : 'auto',
    width: 42,
    height: 42,
    backgroundColor: '#3a3a3a',
    color: '#fff',
    '&:hover': { backgroundColor: '#111' },
});

function Certificates() {
    const [activeCategory, setActiveCategory] = useState('learning');
    const [openPopup, setOpenPopup] = useState(false);
    const [popupImage, setPopupImage] = useState('');
    const [groupSize, setGroupSize] = useState(() => (window.innerWidth < 768 ? 1 : 2));

    useEffect(() => {
        const handleResize = () => {
            setGroupSize(window.innerWidth < 768 ? 1 : 2);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const categories = {
        learning: [
            { id: 1, title: 'Web Development', img: webDev, desc: 'Web Development course offered by SkillForge' },
            { id: 2, title: 'Python Fundamentals', img: pyFundamentals, desc: 'Python Fundamentals offered by Infosys' },
            { id: 3, title: 'Software Development', img: sd, desc: 'Career Essentials in Software Development' },
            { id: 4, title: 'Basics of Python', img: basicsOfPPython, desc: 'Basics of Python' },
            { id: 5, title: 'Oracle cloud overview', img: oracle, desc: 'Oracle cloud badge' },
        ],
        events: [
            { id: 1, title: 'International conference', img: madurai, desc: 'Development of Science in recent trends' },
            { id: 2, title: 'Technical event', img: ardinnovate, desc: 'Ardinnovate' },
        ],
        internship: [
            { id: 1, title: 'Web Development Intern', img: internshipCertificate, desc: '2-Month Internship at SkillForge' },
        ],
    };

    const categoryIcons = {
        learning: <SchoolIcon />,
        events: <EventIcon />,
        internship: <WorkIcon />,
    };

    const handleImageClick = (image) => {
        setPopupImage(image);
        setOpenPopup(true);
    };

    const groupCertificates = (certificates, size) => {
        const groups = [];
        for (let i = 0; i < certificates.length; i += size) {
            groups.push(certificates.slice(i, i + size));
        }
        return groups;
    };

    const pages = groupCertificates(categories[activeCategory], groupSize);

    const renderCard = (cert, alone) => (
        <div
            key={`${activeCategory}-${cert.id}`}
            className={`certificate-card frame-card${alone ? ' is-single' : ''}`}
            data-parallax={cert.id % 2 === 0 ? '0.03' : '-0.03'}
        >
            <span className="frame-mark tl" />
            <span className="frame-mark tr" />
            <span className="frame-mark bl" />
            <span className="frame-mark br" />
            <div className="image-container">
                <img
                    src={cert.img}
                    alt={cert.title}
                    className="certificate-image"
                    loading="lazy"
                    decoding="async"
                />
                <IconButton
                    className="enlarge-icon"
                    aria-label={`Enlarge ${cert.title}`}
                    onClick={() => handleImageClick(cert.img)}
                    sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        zIndex: 2,
                        backgroundColor: 'var(--icons)',
                        color: 'var(--background)',
                        '&:hover': { backgroundColor: 'var(--icons-rev)', color: '#1c1712' },
                    }}
                >
                    <ZoomInIcon />
                </IconButton>
            </div>
            <div className="certificate-ribbon">
                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-desc">{cert.desc}</p>
            </div>
        </div>
    );

    const renderPage = (group, index) => (
        <div key={`${activeCategory}-${groupSize}-${index}`} className="certificate-group">
            {group.map((cert) => renderCard(cert, group.length === 1))}
        </div>
    );

    return (
        <div className="skills">
            <div className="text-area-skills">
                <p data-aos="fade-up" data-aos-duration="700" data-aos-delay="5" style={{ fontSize: "18px" }}>
                    <b>MY CERTIFICATES</b>
                </p>
                <p data-aos="fade-down" data-aos-duration="700" data-aos-delay="5">
                    <b>__What I Earned?__</b>
                </p>
                <div className="page-content">
                    <section className="certificates">
                        <div className="certificates-container">
                            <div className="carousel">
                                {pages.length > 1 ? (
                                    <div className="cert-swiper-wrap">
                                        <IconButton
                                            className="cert-prev"
                                            aria-label="Previous certificates"
                                            sx={arrowButtonSx('left')}
                                        >
                                            <NavigateBeforeIcon />
                                        </IconButton>
                                        <Swiper
                                            key={`${activeCategory}-${groupSize}`}
                                            className="cert-swiper"
                                            modules={[Navigation, Pagination, Autoplay]}
                                            navigation={{ prevEl: '.cert-prev', nextEl: '.cert-next' }}
                                            pagination={{ clickable: true }}
                                            autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                                            spaceBetween={0}
                                            slidesPerView={1}
                                            speed={450}
                                        >
                                            {pages.map((group, index) => (
                                                <SwiperSlide key={`${activeCategory}-${groupSize}-${index}`}>
                                                    {renderPage(group, index)}
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <IconButton
                                            className="cert-next"
                                            aria-label="Next certificates"
                                            sx={arrowButtonSx('right')}
                                        >
                                            <NavigateNextIcon />
                                        </IconButton>
                                    </div>
                                ) : (
                                    pages.map(renderPage)
                                )}
                            </div>
                            <div className="category-tabs" role="tablist">
                                {Object.keys(categories).map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeCategory === category}
                                        className={`tab-button ${activeCategory === category ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {categoryIcons[category]}
                                        <span className="button-words">{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                                    </button>
                                ))}
                            </div>

                            <Dialog
                                open={openPopup}
                                onClose={() => setOpenPopup(false)}
                                maxWidth="md"
                                disableScrollLock
                                PaperProps={{ className: 'studio-lightbox' }}
                            >
                                <IconButton aria-label="Close" className="studio-popup-close" onClick={() => setOpenPopup(false)}>
                                    <CloseIcon />
                                </IconButton>
                                {popupImage && (
                                    <img src={popupImage} alt="Certificate" className="popup-image" decoding="async" />
                                )}
                            </Dialog>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Certificates;
