import React, { useEffect, useState } from "react";
import API from "../api";
import MatchCard from "../components/MatchCard";

const Live = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLiveMatches = async () => {
    try {
      const response = await API.get("/matches/v1/live");

      const data = response.data.typeMatches;

      let allMatches = [];

      data.forEach((type) => {
        type.seriesMatches.forEach((series) => {
          if (series.seriesAdWrapper) {
            allMatches.push(...series.seriesAdWrapper.matches);
          }
        });
      });

      setMatches(allMatches);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveMatches();

    const interval = setInterval(() => {
      fetchLiveMatches();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">Live Matches</h1>

      {loading ? (
        <h2>Loading...</h2>
      ) : (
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
      )}
    </div>
  );
};

export default Live;