// src/components/MatchCard.jsx

import React from "react";

import {
  Radio,
  Circle,
} from "lucide-react";

const MatchCard = ({ match }) => {

  const team1 =
    match?.team1;

  const team2 =
    match?.team2;

  const team1Score =
    match?.team1Score?.inngs1;

  const team2Score =
    match?.team2Score?.inngs1;

  return (
    <div className="group relative overflow-hidden rounded-[30px] border border-white/5 bg-gradient-to-br from-[#111827] to-[#0f172a] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/20">

      {/* GLOW */}

      <div className="absolute right-0 top-0 h-40 w-40 bg-cyan-500/10 blur-3xl"></div>

      {/* HEADER */}

      <div className="relative z-10 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400">

            <Radio size={14} />

            LIVE

          </div>

          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">

            {match?.matchFormat}

          </span>

        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-cyan-500/10 hover:text-cyan-400">

          <Circle size={16} />

        </button>

      </div>

      {/* SERIES */}

      <div className="relative z-10 mt-5">

        <p className="text-sm font-medium text-cyan-400">

          {match?.seriesName}

        </p>

        <h2 className="mt-2 text-2xl font-bold leading-snug text-white">

          {team1?.teamName}

          <span className="mx-2 text-slate-500">
            vs
          </span>

          {team2?.teamName}

        </h2>

      </div>

      {/* SCORE SECTION */}

      <div className="relative z-10 mt-8 space-y-4">

        {/* TEAM 1 */}

        <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-900/70 p-4">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-lg font-bold text-blue-400">

              {team1?.teamSName}

            </div>

            <div>

              <h3 className="text-lg font-semibold">

                {team1?.teamName}

              </h3>

              <p className="text-sm text-slate-400">

                Batting

              </p>

            </div>

          </div>

          <div className="text-right">

            <h2 className="text-2xl font-black text-white">

              {team1Score?.runs || 0}

              /

              {team1Score?.wickets || 0}

            </h2>

            <p className="mt-1 text-sm text-slate-400">

              Overs:
              {" "}
              {team1Score?.overs || 0}

            </p>

          </div>

        </div>

        {/* TEAM 2 */}

        <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-900/70 p-4">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-lg font-bold text-cyan-400">

              {team2?.teamSName}

            </div>

            <div>

              <h3 className="text-lg font-semibold">

                {team2?.teamName}

              </h3>

              <p className="text-sm text-slate-400">

                Bowling

              </p>

            </div>

          </div>

          <div className="text-right">

            <h2 className="text-2xl font-black text-white">

              {team2Score?.runs || 0}

              /

              {team2Score?.wickets || 0}

            </h2>

            <p className="mt-1 text-sm text-slate-400">

              Overs:
              {" "}
              {team2Score?.overs || 0}

            </p>

          </div>

        </div>

      </div>

      {/* STATUS */}

      <div className="relative z-10 mt-6 rounded-2xl border border-cyan-500/10 bg-cyan-500/10 p-4 text-center">

        <p className="text-sm font-medium text-cyan-300">

          {match?.status}

        </p>

      </div>

    </div>
  );
};

export default MatchCard;