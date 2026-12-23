---
name: Ethiopian Driving Exam
summary: Offline driving-licence exam prep in Amharic, Afaan Oromo and Somali, built for first-time smartphone users.
role: Built
roleNote: My own product, design to backend
year: '2026'
kind: Mobile app · EdTech
stack: [Flutter, Dart, Cloudflare R2, Node.js, Admin dashboard]
featured: true
order: 4
status: coming-soon
privateRepo: true
frame: phone
icon: ../../assets/projects/driving-exam/icon.png
accent: '#1F8A5B'
screenshots:
  - { src: ../../assets/projects/driving-exam/home.jpg, alt: Home screen with practice, timed exam and mistakes modes }
  - { src: ../../assets/projects/driving-exam/practice.jpg, alt: Practice question with immediate feedback }
  - { src: ../../assets/projects/driving-exam/signs.jpg, alt: Road signs study screen }
  - { src: ../../assets/projects/driving-exam/result.jpg, alt: Exam result screen }
---

I started this after taking driving lessons myself. The existing exam apps in Ethiopia look dated, run full-screen ads, ignore Afaan Oromo and Somali, and break without internet.

## What I built

- **Three languages from one Flutter codebase:** Amharic, Afaan Oromo and Somali, with a first-launch language picker and a flag switcher.
- **Designed for non-technical users:** every screen tells the user what to do, with animated tap cues and colours that mean something (practice, timed exam, mistakes). No login wall before studying.
- **Works offline:** 14 official PDF manuals (about 58 MB) moved out of the app bundle to Cloudflare R2, downloaded once and cached for good.
- **Exam logic:** only the final exam is timed and scored at the end; every other mode gives immediate right/wrong feedback.
- **Backend and admin:** an analytics endpoint and an admin dashboard, ready for the post-launch roadmap.

Status: submitted to Google Play and waiting for approval.
