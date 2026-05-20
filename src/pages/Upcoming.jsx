import React, { useEffect, useState } from "react";
import API from "../api";
import MatchCard from "../components/MatchCard";

const Upcoming = () => {
    const [matches, setMatches] = useState([]);

    useEffect(() => {
        fetchUpcomingMatches();
    }, []);

    const fetchUpcomingMatches = async () => {
        try {
            const response = await API.get("/matches/v1/upcoming");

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
            <h1>Upcoming Matches</h1>

            <div className="match-container">
                {matches.map((match) => (
                    <MatchCard
                        key={match.matchInfo.matchId}
                        match={match.matchInfo}
                    />
                ))}
            </div>
        </div>
    );
};

export default Upcoming;