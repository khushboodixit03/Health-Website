import React from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
    return (
        <div className="login-page">
            {/* The standard Header from the layout will be visible above this */}
            <div className="login-container">
                <div className="login-icon-wrapper">
                    <div className="user-icon">👤</div>
                    <span className="login-text">Login</span>
                </div>

                <form className="login-form">
                    <div className="form-group">
                        <input type="email" placeholder="example@domain.com" required />
                    </div>
                    <div className="form-group">
                        <input type="password" placeholder="password" required />
                    </div>

                    <div className="forgot-password">
                        <a href="#">Forgot password</a>
                    </div>

                    <button type="submit" className="btn-submit">SUBMIT</button>

                    <div className="register-link-wrapper">
                        <Link to="/register" className="register-link">Don't have an account?</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
