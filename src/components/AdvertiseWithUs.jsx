import React from 'react';

const AdvertiseWithUs = () => {
    return (
        <div className="advertise-page">
            <div className="container">
                <h1 className="advertise-header">ADVERTISE WITH US</h1>

                <div className="advertise-content">
                    <div className="advertise-text">
                        <h2 className="advertise-subheader">OUR SERVICES TO INCREASE YOUR REACH</h2>
                        <p>
                            <strong>MEDICAL DIALOGUES</strong> is an online healthcare news portal that publishes
                            content related to the healthcare sector, medical news across 22
                            specializations, pharmaceutical news, medical education, start-ups
                            medical device companies news. We have built a strong and loyal
                            readership base amongst physicians and healthcare workers who
                            regularly read the Medical Dialogues for their news and information
                            needs. Advertising with us provides a unique opportunity to reach a vast
                            healthcare audience.
                        </p>
                        <p>
                            Increase your reach to HCPs and Medicos through us.
                        </p>
                    </div>

                    <div className="advertise-illustration">
                        {/* Placeholder for the doctor illustration */}
                        <div className="illustration-circle">
                            <img
                                src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg?size=626&ext=jpg"
                                alt="Doctor Illustration"
                                className="doctor-img"
                            />
                        </div>
                        {/* Decorative elements */}
                        <div className="decor decor-1">+</div>
                        <div className="decor decor-2">💊</div>
                        <div className="decor decor-3">📋</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdvertiseWithUs;
