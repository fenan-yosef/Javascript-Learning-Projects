---
name: FutsalVerse
summary: Find and book futsal and football pitches across Addis Ababa, backed by a scraped database of real venues.
role: Built
year: '2026'
kind: Web app + data pipeline
stack: [Next.js 16, React 19, Tailwind CSS 4, Python scrapers]
featured: true
order: 6
frame: browser
links:
  live: https://futsalverse.vercel.app
  github: https://github.com/fenan-yosef/futsal_verse
screenshots:
  - { src: ../../assets/projects/futsalverse/home.jpg, alt: FutsalVerse home page with pitch booking form }
  - { src: ../../assets/projects/futsalverse/home-mobile.jpg, alt: FutsalVerse on a phone }
---

FutsalVerse helps players in Addis Ababa find a pitch, book a slot and find a team through solo matchmaking.

## What I built

- **Data pipeline:** Python scrapers that collect venues from booking platforms, the city sports bureau and local directories, then merge them into one database with sub-cities, surfaces, prices and lighting.
- **Booking web app:** pitch search by sub-city, surface, duration and time slot, with local payment options in the flow.
