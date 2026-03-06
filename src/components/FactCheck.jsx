import React from 'react';

const FactCheck = () => {
    const latestFactChecks = [
        {
            title: 'Fact Check: Viral Circular Alleging Madhubani Medical College Threatened Nikah for Couples During...',
            image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=250&fit=crop',
            result: 'FALSE'
        },
        {
            title: 'Fact Check: Can Kali Mirch and Sonth Cure Thyroid Within a Month?',
            image: 'https://images.unsplash.com/photo-1615554803525-2e612f0b933d?w=400&h=250&fit=crop',
            result: 'FALSE'
        },
        {
            title: 'Fact Check: Can applying mango seeds twice a week on scalp prevent hair fall?',
            image: 'https://images.unsplash.com/photo-1601493700440-ae2f2323e079?w=400&h=250&fit=crop',
            result: 'FALSE'
        },
        {
            title: 'Fact Check: Can Turmeric Ghee Shot Detox Liver In Two to Three weeks?',
            image: 'https://images.unsplash.com/photo-1611599537845-1c7cea39c6b8?w=400&h=250&fit=crop',
            result: 'MOSTLY FALSE'
        }
    ];

    const dietFactChecks = [
        {
            title: 'Fact Check: Can Kali Mirch and Sonth Cure Thyroid Within a Month?',
            image: 'https://images.unsplash.com/photo-1615554803525-2e612f0b933d?w=400&h=250&fit=crop',
            result: 'FALSE'
        },
        {
            title: 'Fact Check: Can Turmeric Ghee Shot Detox Liver In Two to Three weeks?',
            image: 'https://images.unsplash.com/photo-1611599537845-1c7cea39c6b8?w=400&h=250&fit=crop',
            result: 'MOSTLY FALSE'
        },
        {
            title: 'Fact Check: Thyroid Remedy - Is it effective?',
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=250&fit=crop',
            result: 'FALSE'
        },
        {
            title: 'Fact Check: Raw Garlic and milk eliminates joint aches?',
            image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=250&fit=crop',
            result: 'FALSE'
        }
    ];

    const renderCard = (item, idx) => (
        <div key={idx} className="fact-check-card">
            <div className="fact-check-img-wrapper">
                <img src={item.image} alt={item.title} className="fact-check-img" />
                <div className="fact-check-stamp">
                    <div className={`stamp-ring ${item.result === 'MOSTLY FALSE' ? 'stamp-mostly' : 'stamp-false'}`}>
                        {item.result}
                    </div>
                </div>
            </div>
            <h3 className="fact-check-card-title">{item.title}</h3>
        </div>
    );

    return (
        <div className="fact-check-page">
            <div className="container">

                <h1 className="page-main-header">Fact Check</h1>

                {/* Section 1 */}
                <section className="fact-check-section">
                    <div className="vaccine-header">
                        <h2 className="vaccine-title">Latest Fact Check</h2>
                        <button className="btn-view-all-black">View All</button>
                    </div>

                    <div className="vaccine-grid">
                        {latestFactChecks.map(renderCard)}
                    </div>
                </section>

                {/* Section 2 */}
                <section className="fact-check-section">
                    <div className="vaccine-header">
                        <h2 className="vaccine-title">Diet And Nutrition Fact Check</h2>
                        <button className="btn-view-all-black">View All</button>
                    </div>

                    <div className="vaccine-grid">
                        {dietFactChecks.map(renderCard)}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default FactCheck;
