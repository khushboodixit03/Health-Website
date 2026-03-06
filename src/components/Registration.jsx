import React from 'react';
import './Registration.css';

const Registration = () => {
    return (
        <div className="registration-page">
            <div className="registration-container">
                <h2 className="registration-title">
                    <span className="title-underline">Registration</span>
                </h2>

                <form className="registration-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="Full Name" />
                        </div>
                        <div className="form-group">
                            <label>Email *</label>
                            <input type="email" placeholder="example@domain.com" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input type="tel" placeholder="Mobile Number" />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" />
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Organization</label>
                        <input type="text" placeholder="Organization" />
                    </div>

                    <div className="form-group full-width">
                        <label>State</label>
                        <input type="text" placeholder="State" />
                    </div>

                    <div className="form-group full-width">
                        <label>Country *</label>
                        <select required>
                            <option value="">Select Option</option>
                            <option value="in">India</option>
                            <option value="us">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="form-group full-width">
                        <label>Choose Work Category *</label>
                        <select required>
                            <option value="">Select Option</option>
                            <option value="doctor">Doctor</option>
                            <option value="student">Medical Student</option>
                            <option value="researcher">Researcher</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="terms-checkbox">
                        <input type="checkbox" id="terms" required />
                        <label htmlFor="terms">
                            By Clicking on Register, I agree to <a href="#">Terms & Conditions</a> & <a href="#">Privacy Policy</a>
                        </label>
                    </div>

                    <button type="submit" className="btn-register">Register</button>
                </form>
            </div>
        </div>
    );
};

export default Registration;
