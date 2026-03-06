import React from 'react';

const Webinars = () => {
    const latestWebinars = [
        {
            category: 'paediatrics',
            date: '9 Oct 2025 3:00 PM',
            title: 'The Science of Skin Defense: Preventing Pediatric Dermatoses through pH and...',
            presenter: 'Dr N. Karthik Nagesh',
            image: 'https://images.unsplash.com/photo-1576091160550-2173ff9e5fe3?w=400&h=250&fit=crop',
        },
        {
            category: 'Cardiology',
            date: '25 Sept 2025 8:30 PM',
            title: 'CHIP Webinar South India Edition',
            presenter: 'Dr. Seeta, Dr. Sundares...',
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=250&fit=crop',
        },
        {
            category: 'Dentistry',
            date: '21 Sept 2025 4:30 PM',
            title: 'Abbott: eSpotlight Orocare - Silchar',
            presenter: 'Ashim Roy',
            image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400&h=250&fit=crop',
        }
    ];

    return (
        <div className="webinars-page">
            <div className="container">
                {/* Hero Section */}
                <section className="webinar-hero">
                    <div className="webinar-hero-content">
                        <div className="webinar-meta">
                            <span className="badge-yellow">paediatrics</span>
                            <span className="hero-date">📅 9 Oct 2025</span>
                        </div>
                        <h1 className="webinar-hero-title">
                            The Science of Skin Defense: Preventing Pediatric Dermatoses through pH and Microbiome Balance
                        </h1>
                        <p className="webinar-hero-desc">
                            Join our webinar: "The Science of Skin Defense: Preventing Pediatric Dermatoses through pH and Microbiome Balance" on 9th October at 3:00 PM....
                        </p>
                        <button className="btn-view-more">VIEW MORE →</button>
                    </div>
                    <div className="webinar-hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop"
                            alt="Featured Webinar"
                        />
                        <div className="hero-view-now">
                            <button className="btn-view-now-red">👁 VIEW NOW</button>
                        </div>
                    </div>
                </section>

                {/* Navigation Tabs */}
                <div className="webinar-tabs">
                    <button className="tab active">Upcoming</button>
                    <button className="tab">Reserved</button>
                </div>

                {/* Latest Webinars Grid */}
                <section className="latest-webinars">
                    <div className="section-header">
                        <h2>Latest Webinars</h2>
                        <a href="#" className="view-all">View All</a>
                    </div>

                    <div className="webinars-grid">
                        {latestWebinars.map((webinar, idx) => (
                            <div key={idx} className="webinar-card">
                                <div className="card-header">
                                    <div className="presenter-avatar">🧑‍⚕️</div>
                                    <span className="presenter-name">{webinar.presenter}</span>
                                </div>

                                <div className="card-image-wrap">
                                    <img src={webinar.image} alt={webinar.title} className="card-image" />
                                    <div className="card-overlay-bottom">
                                        <div className="card-meta-row">
                                            <span className="card-date">{webinar.date}</span>
                                            <button className="btn-card-view">👁 VIEW NOW</button>
                                        </div>
                                        <div className="card-category">{webinar.category}</div>
                                    </div>
                                </div>

                                <div className="card-body">
                                    <h3 className="card-title">{webinar.title}</h3>
                                    <p className="card-desc">
                                        Join us for an engaging session that brings together leading minds in INTERVENTIONAL CARDIOLOGY...
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Webinars;
