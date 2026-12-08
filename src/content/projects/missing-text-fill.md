---
title: "Missing Text Fill App"
summary: "BERT-based masked language model that predicts missing words with 72% accuracy, served through a Flask web interface."
category: "Machine learning"
date: 2025-05-01 # TODO: confirm date
skills: ["Python", "PyTorch", "Flask"]
repoUrl: "https://github.com/Pfiesteria/Text-Fill"
featured: true
---

## Overview
A masked language model built on BERT and trained on works by Jane Austen and other non-literary text. The goal was to see whether the model could fill in missing words without losing the context of the original sentence.

## What I built
- Full data pipelines for **preprocessing, tokenization and training**.
- Multiple model variants (pretrained, 3-epoch and 10-epoch), compared to reduce overfitting.
- A **Flask** web interface that returns real-time predictions for a sentence with masked words.

## Outcome
**72% prediction accuracy** across 10,000+ test cases.
