# Course backlog

Created: 30 Dec 2026

This file is the single source of truth for courses queued to be built. Update it in the same PR that builds or drops a course. Each course waits for Devilliers' go-ahead before building.

## How sources work

- **MIT OCW:** use transcripts from ocw.mit.edu.
- **YouTube:** transcripts can't be fetched from the bot's computer because YouTube blocks it. Devilliers downloads the transcript (`.vtt` plus `.info.json`) on his own computer and uploads it in chat.

## Queued

| Course | Source | Length | Topic | Transcript | Notes |
| --- | --- | --- | --- | --- | --- |
| CS50 Cybersecurity | David J. Malan, CS50 (Harvard), [YouTube](https://www.youtube.com/watch?v=9HOpanT0GRs) | 7 h 44 m | Security | Devilliers uploads | — |
| Introduction to Linux | Beau Carnes, freeCodeCamp.org, [YouTube](https://www.youtube.com/watch?v=sWbUDq4S6Y8) ([text version](https://www.freecodecamp.org/news/introduction-to-linux/)) | 6 h 07 m | Programming (verify topic fit) | Devilliers uploads | Based on Linux Foundation LFS101x |
| MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013) | MIT OCW, Kempthorne, Lee, Strela, Xia, [18.S096](https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/) | 24 lectures | Mathematics | ocw.mit.edu | Likely split into unit courses like 18.03. Alternative newer version: [18.642 Fall 2024](https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/) (22 videos, lectures 3 and 22 missing) |

## Considered, not added

- [Heath Adams' 15 h pentest course](https://www.youtube.com/watch?v=3Kq1MIfTWCE) (later option)
- [freeCodeCamp Parrot OS course by Declan Middleton](https://www.youtube.com/watch?v=cqfl38Ip1ho)
- [MIT Missing Semester](https://missing.csail.mit.edu/2026/)

## Built

See [`public/courses/index.json`](public/courses/index.json) and the [live site](https://devilears.github.io/devilears-courses/).

- MIT 6.042J Mathematics for Computer Science (Fall 2010) was built as four unit courses, from `mit-6-042-unit-1-proofs` to `mit-6-042-unit-4-probability`, and is marked built in the Mathematics syllabus.
- MIT 6.041 Probabilistic Systems Analysis and Applied Probability (Fall 2010) was built as four unit courses, from `mit-6-041-unit-1-probability-models-and-discrete-random-variables` to `mit-6-041-unit-4-limit-theorems-and-inference`, and is marked built in the Mathematics syllabus.
