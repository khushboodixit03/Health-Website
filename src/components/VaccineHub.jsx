import React from 'react';

const VaccineHub = () => {
    const latestArticles = [
        {
            title: 'Indian Consensus Guidelines on Adult Immunization 2026 Update Released: Key Takeaways',
            image: 'https://images.unsplash.com/photo-1633525164406-fcbbfa39e557?w=400&h=250&fit=crop',
            hasOverlayTitle: true
        },
        {
            title: 'Next-generation influenza vaccines could save millions of lives, finds WHO',
            image: 'https://images.unsplash.com/photo-1584308666744-24d5e1dcbd81?w=400&h=250&fit=crop',
            hasOverlayTitle: false
        },
        {
            title: 'HPV Vaccination May Allow Much Less Frequent Cervical Cancer Screening: Study',
            image: 'https://images.unsplash.com/photo-1628102491629-778571d893a3?w=400&h=250&fit=crop',
            hasOverlayTitle: false
        },
        {
            title: 'COVID-19 Vaccination Linked to Lower Hospitalization and Death Risk: NEJM Study',
            image: 'https://images.unsplash.com/photo-1610313883344-9c0953a7aefe?w=400&h=250&fit=crop',
            hasOverlayTitle: false
        }
    ];

    return (
        <div className="vaccine-page">
            <div className="container">

                {/* Section 1 */}
                <section className="vaccine-section">
                    <div className="vaccine-header">
                        <h2 className="vaccine-title">Latest On Vaccine & Immunization</h2>
                        <button className="btn-view-all-black">View All</button>
                    </div>

                    <div className="vaccine-grid">
                        {latestArticles.map((article, idx) => (
                            <div key={idx} className="vaccine-card">
                                <div className="vaccine-img-wrapper">
                                    <img src={article.image} alt="Vaccine news" className="vaccine-img" />
                                    {article.hasOverlayTitle && (
                                        <div className="vaccine-img-overlay">
                                            Indian Consensus Guidelines on Adult Immunization 2026 Update Released: Key Takeaways
                                        </div>
                                    )}
                                </div>
                                <h3 className="vaccine-card-title">{article.title}</h3>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 2 (Duplicate data to match screenshot layout) */}
                <section className="vaccine-section">
                    <div className="vaccine-header">
                        <h2 className="vaccine-title">Vaccine & Immunization News</h2>
                        <button className="btn-view-all-black">View All</button>
                    </div>

                    <div className="vaccine-grid">
                        {latestArticles.map((article, idx) => (
                            <div key={`dup-${idx}`} className="vaccine-card">
                                <div className="vaccine-img-wrapper">
                                    <img src={article.image} alt="Vaccine news" className="vaccine-img" />
                                    {article.hasOverlayTitle && (
                                        <div className="vaccine-img-overlay">
                                            Indian Consensus Guidelines on Adult Immunization 2026 Update Released: Key Takeaways
                                        </div>
                                    )}
                                </div>
                                <h3 className="vaccine-card-title">{article.title}</h3>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default VaccineHub;
