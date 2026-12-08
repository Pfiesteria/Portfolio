---
title: "Discord NYT Connections Bot"
summary: "Real-time multiplayer Discord Activity where 15,000 players solve the daily NYT Connections puzzle together, with live shared progress and season leaderboards."
category: "Discord Activity"
date: 2026-06-01
role: "Co-built with a teammate, with all development shared"
skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "Supabase", "Vite", "Tailwind CSS", "Vercel", "Railway"]
repoUrl: "https://github.com/shi-feng-wu/connections"
demoUrl: "https://disconnections.app"
featured: true
---

## Overview
A Discord Activity that lets everyone in a voice channel solve the daily NYT Connections puzzle together. Progress is shared live between players, and scores feed a persistent season and all-time leaderboard. It has been played by **15,000 unique players**.

I co-built it with a teammate, and we shared every part of development, from architecture to frontend to scoring.

## Architecture
We designed a three-platform serverless architecture:

- **Vercel serverless functions** handle the game API.
- **Supabase Postgres** stores scores durably and serves leaderboard queries through RPCs.
- **An always-on SSE relay on Railway** fans live game updates out to every connected client, so all players see each guess as it happens.

## Anti-cheat scoring
Scores are calculated on the server, never trusted from the client. The server replays each player's submitted guesses against the real solution, and measures solve time against an HMAC-signed session so start times can't be forged.
