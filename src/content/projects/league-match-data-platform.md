---
title: "League of Legends Match Data Platform"
summary: "Full-stack match tracker with a NestJS REST API and Next.js frontend that syncs and displays match history, champion win rates and stat breakdowns."
category: "Full-stack app"
date: 2026-06-01 # TODO: confirm date
skills: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker", "Swagger"]
repoUrl: "https://github.com/Pfiesteria/lol-tracker"
screenshots:
  - src: "/LoL-Tracker img1.png"
    alt: "LoL Tracker player profile showing win rate summary, champion stats, and match history"
    caption: "Player dashboard with overall win rate summary, champion breakdown, and paginated match history."
  - src: "/LoL-Tracker img2.png"
    alt: "LoL Tracker home page showing tracked players and latest games feed"
    caption: "Tracked players overview with win-rate cards and a cross-account latest games feed."
featured: true
---

## Overview
A full-stack League of Legends match tracker. Players can look up their match history, champion win rates and detailed stat breakdowns.

## What I built
- A **NestJS REST API** (documented with Swagger) paired with a **Next.js** frontend.
- Ingestion from the **Riot Games API**, storing live match data in **PostgreSQL** through **Prisma**, with paginated match history for efficient retrieval.
- A **containerized setup with Docker Compose**. A Next.js reverse proxy sits in front of the API so the browser never talks to it directly.
