// src/pages/HomePage.jsx

import React from "react";
import {
    Radio,
    Calendar,
    History,
} from "lucide-react";

const HomePage = () => {
    return (
        <div className="homepage">

            {/* HERO */}

            <div className="hero-section">

                <div className="hero-left">
                    <h1>
                        Live Cricket <span>Dashboard</span>
                    </h1>

                    <p>
                        Track live cricket scores, upcoming fixtures,
                        and recent match results in real time.
                    </p>

                    <button>
                        Explore Matches
                    </button>
                </div>

                <div className="hero-right">
                    <img
                        src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e"
                        alt="cricket"
                    />
                </div>
            </div>

            {/* STATS */}

            <div className="stats-grid">

                <a href="/live" className="stat-card">
                    <Radio size={35} />
                    <h2>Live Matches</h2>
                    <p>Real-time live scores</p>
                </a>

                <a href="/upcoming" className="stat-card">
                    <Calendar size={35} />
                    <h2>Upcoming</h2>
                    <p>Upcoming cricket fixtures</p>
                </a>

                <a href="/recent" className="stat-card">
                    <History size={35} />
                    <h2>Recent</h2>
                    <p>Recently completed matches</p>
                </a>

            </div>

            {/* FEATURE SECTION */}

            <div className="feature-section">

                <div className="feature-card">
                    <h2>Fast Live Updates</h2>

                    <p>
                        Get automatic score updates every few seconds
                        using Cricbuzz API integration.
                    </p>
                </div>

                <div className="feature-card">
                    <h2>Responsive Design</h2>

                    <p>
                        Optimized for mobile, tablet, and desktop
                        viewing experience.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default HomePage;