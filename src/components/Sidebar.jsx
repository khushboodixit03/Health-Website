import React from 'react';

const Sidebar = () => {
    const editorialItems = [
        {
            title: 'Expert Perspectives on the COMBINE Angina Study - with Dr Hanish Gupta',
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=120&h=80&fit=crop',
            isVideo: true
        },
        {
            title: 'Massive Medical Negligence of the government - Dr Rajeev Joshi',
            image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=120&h=80&fit=crop',
            isVideo: false
        },
        {
            title: 'Empagliflozin & Sitagliptin - Landmark Trials Revisited in 2026',
            image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=120&h=80&fit=crop',
            isVideo: true
        },
        {
            title: 'Therapeutic Application of Empagliflozin, Sitagliptin, and Metformin...',
            image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=120&h=80&fit=crop',
            isVideo: true
        },
        {
            title: 'Aspirin Benefit for Cardiovascular Diseases - Recent Guidelines',
            image: 'https://images.unsplash.com/photo-1631815587646-b85a1bb027e1?w=120&h=80&fit=crop',
            isVideo: false
        }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-sticky-group">
                <div className="sidebar-section">
                    <h3 className="sidebar-title">Editorial</h3>
                    <div className="sidebar-list">
                        {editorialItems.map((item, index) => (
                            <a href="#" key={index} className="sidebar-item">
                                <h4 className="sidebar-item-title">{item.title}</h4>
                                <div className="sidebar-thumbnail-wrapper">
                                    <img src={item.image} alt="Thumbnail" className="sidebar-thumbnail" />
                                    {item.isVideo && <div className="play-icon"></div>}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="sidebar-section">
                    <h3 className="sidebar-title">Journal Club Today</h3>
                    <div className="sidebar-video-card">
                        <div className="sidebar-video-thumbnail">
                            <img
                                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=300&fit=crop"
                                alt="Dr Pravin Banodkar"
                            />
                            <div className="play-icon large-play-icon"></div>
                        </div>
                        <h4 className="sidebar-video-title">Decoding Back acne with Dermatologist Dr Pravin Banodkar</h4>
                        <div className="sidebar-view-all-wrapper">
                            <button className="sidebar-btn-view-all">View All</button>
                        </div>
                    </div>
                </div>

                <div className="sidebar-section">
                    <h3 className="sidebar-title">Health News Today</h3>
                    <div className="sidebar-video-card">
                        <div className="sidebar-video-thumbnail">
                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=300&fit=crop"
                                alt="Health News Anchor"
                            />
                            <div className="play-icon large-play-icon"></div>
                        </div>
                        <h4 className="sidebar-video-title">Health Bulletin 03/March/2026</h4>
                        <div className="sidebar-view-all-wrapper">
                            <button className="sidebar-btn-view-all">View All</button>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
