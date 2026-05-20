import React, { useEffect, useState } from "react";
import API from "../api";
import MatchCard from "../components/MatchCard";

const Recent = () => {
    const [matches, setMatches] = useState([]);

    useEffect(() => {
        fetchRecentMatches();
    }, []);

    const fetchRecentMatches = async () => {
        try {
            const response = await API.get("/matches/v1/recent");

            const data = response.data.typeMatches;

            let allMatches = [];

            data.forEach((type) => {
                type.seriesMatches.forEach((series) => {
                    if (series.seriesAdWrapper) {
                        allMatches.push(
                            ...series.seriesAdWrapper.matches
                        );
                    }
                });
            });

            setMatches(allMatches);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>
            <h1>Recent Matches</h1>

            <div className="match-container">
                {matches.map((match) => (
                    <MatchCard
                        key={match.matchInfo.matchId}
                        match={{
                            ...match.matchInfo,
                            ...match.matchScore,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Recent;