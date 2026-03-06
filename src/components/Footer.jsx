import React, { useState, useEffect } from 'react';
import './Footer.css';

const Footer = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        <footer className="footer-wrapper">
            <div className="container footer-container">
                <div className="footer-grid">
                    {/* Column 1: Contact Info */}
                    <div className="footer-col">
                        <h3 className="footer-logo">Medical Dialogues</h3>
                        <div className="footer-contact">
                            <p><strong>Email:</strong> info@medicaldialogues.in</p>
                            <p><strong>Phone:</strong> 011 - 4372 0751</p>
                            <p><strong>Address:</strong> 72, Ansari Road Darya Ganj,<br />New Delhi (110002), India</p>
                        </div>
                        <div className="footer-socials">
                            <p><strong>Follow us on</strong></p>
                            <div className="social-icons">
                                <a href="#" className="social-icon fb">f</a>
                                <a href="#" className="social-icon x">𝕏</a>
                                <a href="#" className="social-icon in">in</a>
                                <a href="#" className="social-icon pin">p</a>
                                <a href="#" className="social-icon yt">▶</a>
                            </div>
                        </div>
                        <div className="footer-updated">
                            <p>Website Last Updated On : 2026-03-06 00:00:00</p>
                        </div>
                    </div>

                    {/* Column 2: Company */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Advisory board</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Our Team</a></li>
                            <li><a href="#">Reach our Editor</a></li>
                            <li><a href="#">Feedback</a></li>
                            <li><a href="#">Submit Article</a></li>
                            <li><a href="#">Submit A Claim For Fact Check</a></li>
                            <li><a href="#">Health Dialogues</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Ads & Legal */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Ads & Legal</h4>
                        <ul className="footer-links">
                            <li><a href="#">Advertise</a></li>
                            <li><a href="#">Advertise Policy</a></li>
                            <li><a href="#">Terms and Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Editorial Policy</a></li>
                            <li><a href="#">Disclaimer</a></li>
                            <li><a href="#">Correction Policy</a></li>
                            <li><a href="#">Non Partisanship Policy</a></li>
                            <li><a href="#">Fact Check Methodology and Policy</a></li>
                            <li><a href="#">Refund Policy</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Certifications */}
                    <div className="footer-col badges-col">
                        <div className="footer-badges">
                            <div className="badge-row">
                                <img src="https://via.placeholder.com/120x40/ffffff/000000?text=TRUST+Seal" alt="Trust Seal" className="badge-img" />
                                <img src="https://via.placeholder.com/50x40/ffffff/000000?text=HON" alt="HONcode" className="badge-img" />
                            </div>
                            <img src="https://via.placeholder.com/120x120/4CAF50/ffffff?text=IFCN" alt="IFCN Signatory" className="badge-img ifcn-badge" />
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-disclaimer">
                        <p>
                            Medical Dialogues is health news portal designed to update medical and healthcare professionals but does not limit/block other interested parties from accessing our general health content. The health content on Medical Dialogues and its subdomains is created and/or edited by our expert team, that includes doctors, healthcare researchers and scientific writers, who review all medical information to keep them in line with the latest evidence-based medical information and accepted health guidelines by established medical organizations of the world.
                        </p>
                        <p>
                            Any content/information on this website does not replace the advice of medical and/or health professionals and should not be construed as medical/diagnostic advice/endorsement/treatment or prescription. Use of this site is subject to our terms of use, privacy policy, advertisement policy. You can check out Our Disclaimer. © 2026 Minerva Medical Treatment Pvt Ltd
                        </p>
                    </div>
                    <div className="footer-copyright">
                        <p>© 2026 - Medical Dialogues. All Rights Reserved.</p>
                        <p>Powered By: <strong>Hocalwire</strong></p>
                    </div>
                </div>
            </div>
            {/* Scroll to top button */}
            {isVisible && (
                <div className="scroll-to-top" onClick={scrollToTop}>
                    ▲
                </div>
            )}
        </footer>
    );
};

export default Footer;
