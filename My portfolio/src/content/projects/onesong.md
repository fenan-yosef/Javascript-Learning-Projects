---
name: OneSong
summary: Real-time song requests for DJs and crowds. Web app, Cloud Functions and a Flutter app, live on Google Play.
role: Built
roleNote: Sole engineer on the Upwork contract, Apr–Nov 2026
year: '2026'
kind: Mobile + web platform
stack: [Flutter, React, Vite, Firebase, Cloud Functions, Spotify API, StoreKit, Play Billing]
featured: true
order: 1
frame: phone
island: true
icon: ../../assets/projects/onesong/icon.png
accent: '#F29A1F'
links:
  playStore: https://play.google.com/store/apps/details?id=com.onesong.mobile
screenshots:
  - { src: ../../assets/projects/onesong/dj-console.jpg, alt: OneSong DJ console with a live event and event code }
  - { src: ../../assets/projects/onesong/join.jpg, alt: Attendee screen for joining a live event by code or nearby search }
  - { src: ../../assets/projects/onesong/nearby.jpg, alt: Map-based list of live music events nearby }
  - { src: ../../assets/projects/onesong/vibe-check.jpg, alt: Vibe check screen measuring crowd energy from the microphone }
  - { src: ../../assets/projects/onesong/tip-wallet.jpg, alt: Notes wallet for tipping DJs and requesting songs }
---

OneSong connects a DJ with the people on the dance floor. Attendees join an event by code or find one nearby, request songs, vote on the queue and tip the DJ. The DJ runs the night from a live console.

## What I built

- **One monorepo, three apps:** a React + Vite web app, Firebase Cloud Functions, and a Flutter app for iOS and Android.
- **Real-time queues:** Firestore and the Realtime Database keep requests, votes and the live queue in sync for everyone in the room. Spotify API search powers song requests.
- **Payments:** a dynamic paywall, StoreKit and Google Play in-app purchase pricing kept in sync, and tipping and payout flows handled in background transactions.
- **Releases:** I shipped the Android build to Google Play, including deep links, push notifications and signing. The iOS release to the App Store is in progress.
- **Hardening:** security rules, password resets through Resend, and bounded notification inboxes.

## Outcome

OneSong is live on Google Play, and the App Store release is on its way. The client's review: *"Very clear communication, felt like the more technically sound and experienced and driven version of myself without being a yes person."*
