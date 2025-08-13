// src/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    // Set initial state values for username and password
    const [username, setUsername] = useState('admin@driscolls.com');
    const [password, setPassword] = useState('berries123');
    const navigate = useNavigate();

    const handleSignIn = (e) => {
        e.preventDefault();
        // In a real application, you'd perform authentication here.
        // For this dummy page, we'll simulate a successful sign-in
        // and navigate to the NewProjectPage with some dummy data.

        console.log('Attempting to sign in with:', { username, password });

        // Dummy data to pass to NewProjectPage
        const dummyProjectData = {
            projectName: "Website Redesign",
            entities: {
                "Executive Summary": "This document outlines the business requirements for the complete redesign of our corporate website to improve user experience and brand presence.",
                "Purpose": "The purpose of this project is to enhance user engagement, streamline content delivery, and modernize the visual appeal of the website.",
                "Objectives": "Increase website traffic by 20% within 6 months, reduce bounce rate by 15%, and improve conversion rates by 10%.",
                "Business Needs and Requirements": "Current website is outdated, lacks mobile responsiveness, and has slow loading times. New requirements include a robust CMS, improved search functionality, and integration with CRM.",
                "Key Stakeholders": "Marketing Team, IT Department, Sales Department, Executive Leadership.",
                "Key Milestones with Timelines": "<ul><li>Phase 1: Discovery & Planning (4 weeks)</li><li>Phase 2: Design & Development (8 weeks)</li><li>Phase 3: Content Migration & Testing (6 weeks)</li><li>Phase 4: Launch & Post-Launch Support (2 weeks)</li></ul>",
            },
        };

        // Navigate to the NewProjectPage, passing the dummy data in state
        navigate('/all-projects', { state: dummyProjectData });
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSignIn}>
                <img
                    src="https://driscolls.imgix.net/images/footer-logo.png"
                    alt="Driscoll's Logo"
                    className="driscolls-logo"
                />
                <h2>Sign In</h2>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="sign-in-button">Sign In</button>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <button
                        type="button"
                        className="dev-mode-button"
                        onClick={() => navigate('/developer-mode')}
                    >
                        Enter Developer Mode
                    </button>
                </div>
            </form>
        </div>
    );
};

export default LoginPage;