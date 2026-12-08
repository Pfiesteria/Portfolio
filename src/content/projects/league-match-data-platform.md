---
title: "League of Legends Match Data Platform"
summary: "Full-stack match tracker with a NestJS REST API and Next.js frontend that syncs and displays match history, champion win rates and stat breakdowns."
category: "Full-stack app"
date: 2026-06-01 # TODO: confirm date
skills: ["TypeScript", "NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker", "Swagger"]
repoUrl: "https://github.com/Pfiesteria/lol-tracker"
featured: true
---

## Overview
A full-stack League of Legends match tracker. Players can look up their match history, champion win rates and detailed stat breakdowns.

## What I built
- A **NestJS REST API** (documented with Swagger) paired with a **Next.js** frontend.
- Ingestion from the **Riot Games API**, storing live match data in **PostgreSQL** through **Prisma**, with paginated match history for efficient retrieval.
- A **containerized setup with Docker Compose**. A Next.js reverse proxy sits in front of the API so the browser never talks to it directly.
