import React, { useState } from 'react';
import './HealthDialogues.css';

const HealthDialogues = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const topStories = [
        { image: '/speaker.png', caption: 'राष्ट्रीय आरोग्य मेळावा - 2026: National Health Fair details and highlights' },
        { image: '/group_photo.png', caption: 'AIIMS Bhopal delegation meeting and updates' },
        { image: '/pregnancy.png', caption: 'Preparing for Pregnancy: Expert advice from Dr Parth Shah' }
    ];

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % topStories.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + topStories.length) % topStories.length);

    const latestNews = [
        { title: 'SRMIST and CORE Diagnostics Partner to Strengthen Future-Ready Talent in...', author: 'KHUSHI CHITTORIA' },
        { title: 'Medtronic Partners with Gleneagles Mumbai to Tackle Uncontrolled Hypertension...', author: 'KANCHAN CHAURASIYA' },
        { title: 'Apollo Hospitals Chennai Performs Life-Saving Transplants With Green Corridor...', author: 'KHUSHI CHITTORIA' },
        { title: 'Robot-Assisted Breast Surgery at CK Birla Hospital: Faster Recovery, Better...', author: 'KANCHAN CHAURASIYA' },
    ];

    const healthTopics = [
        { title: 'Robot-Assisted Breast Surgery at CK Birla Hospital: Faster Recovery, Better...', author: 'KANCHAN CHAURASIYA' },
        { title: 'Obesity Among Reproductive Age Women: A Hidden Crisis Affecting Pregnancy...', author: 'KHUSHI CHITTORIA' },
        { title: 'Rare Diseases Explained: Why Early Diagnosis Can Save Lives - Dr Kapali...', author: 'DR NEELAMEGAM THOPPA KAPALI' },
        { title: 'How to Safely Come Off Weight-Loss Injections - Dr Kona', author: 'DR KONA' },
    ];

    const navItems = ['Home', 'Latest News', 'Health Topics', 'Health Tube', 'MDTV', 'Viral Sach (Fact Check)', 'Health FAQ', 'Vaccines', 'Web Stories'];

    return (
        <div className="hd-page-container">

            {/* Standalone Header */}
            <header className="hd-header">
                <div className="container">
                    <div className="hd-logo-box">
                        {/* Simulating the unique logo color scheme */}
                        <div className="hd-logo-icon"></div>
                        <div className="hd-logo-text-group">
                            <h1 className="hd-logo-main"><span className="hd-green">Health</span> <span className="hd-blue">Dialogues</span></h1>
                            <span className="hd-logo-sub">......Let's Talk About Health</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Secondary Navigation */}
            <nav className="hd-nav">
                <div className="container">
                    <ul className="hd-nav-list">
                        {navItems.map((item, idx) => (
                            <li key={idx} className="hd-nav-item">
                                <a href="#">{item}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Main 3-Column Content Layout */}
            <main className="container hd-main-grid">

                {/* Left Column: Latest News */}
                <aside className="hd-sidebar hd-sidebar-left">
                    <h2 className="hd-section-title">Latest News</h2>
                    <div className="hd-article-list">
                        {latestNews.map((news, idx) => (
                            <article key={idx} className="hd-article-item">
                                <h3 className="hd-article-title">{news.title}</h3>
                                <span className="hd-article-author">{news.author}</span>
                            </article>
                        ))}
                    </div>
                </aside>

                {/* Center Column: Top Stories Carousel */}
                <section className="hd-center-column">
                    <h2 className="hd-section-title">Top Stories</h2>

                    <div className="hd-carousel-wrapper">
                        <div className="hd-slide-viewport">
                            <div
                                className="hd-slide-track"
                                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                                {topStories.map((story, idx) => (
                                    <div key={idx} className="hd-slide">
                                        <img
                                            src={story.image}
                                            alt="Top Story"
                                            className="hd-slide-img"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="hd-slide-counter">{currentSlide + 1}/{topStories.length}</div>

                            <button className="hd-carousel-nav hd-nav-prev" onClick={prevSlide}>❮</button>
                            <button className="hd-carousel-nav hd-nav-next" onClick={nextSlide}>❯</button>
                        </div>

                        <h3 className="hd-carousel-caption">
                            {topStories[currentSlide].caption}
                        </h3>
                    </div>
                </section>

                {/* Right Column: Health Topics */}
                <aside className="hd-sidebar hd-sidebar-right">
                    <h2 className="hd-section-title">Health Topics</h2>
                    <div className="hd-article-list">
                        {healthTopics.map((topic, idx) => (
                            <article key={idx} className="hd-article-item">
                                <h3 className="hd-article-title">{topic.title}</h3>
                                <span className="hd-article-author">{topic.author}</span>
                            </article>
                        ))}
                    </div>
                </aside>

            </main>
        </div>
    );
};

export default HealthDialogues;
