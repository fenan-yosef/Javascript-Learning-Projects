---
name: Tufte warehouse catalog
summary: Public product catalog and stock admin for a metals and sanitary-materials importer in Addis Ababa.
role: Built
client: Tufte General Trading Works PLC
year: '2026'
kind: Web app · Client work
stack: [Next.js 16, Tailwind CSS 4, Drizzle ORM, Neon Postgres, Neon Auth, Object Storage, Vercel]
featured: true
order: 5
frame: browser
links:
  live: https://warehouse-catalog-topaz.vercel.app
  github: https://github.com/fenan-yosef/warehouse-catalog
screenshots:
  - { src: ../../assets/projects/warehouse-catalog/home.jpg, alt: Tufte General Trading home page with warehouse hero image }
  - { src: ../../assets/projects/warehouse-catalog/home-mobile.jpg, alt: Tufte catalog on a phone }
---

A catalog customers can browse in English, Amharic or Afaan Oromo, with order buttons for Telegram, WhatsApp and phone. Behind it, an admin panel for the warehouse team.

## What I built

- **Admin:** a dashboard for low and out-of-stock items, quick "+ Arrived / − Sold" stock buttons, photo upload and categories.
- **Business decisions as settings, not code:** show prices or "call for price", show exact stock or status only, set the low-stock threshold.
- **Every stock change is audited:** one function updates the quantity and writes a stock-movement row (who, when, why) in the same transaction.
- **Fast public pages:** cached reads with tag-based invalidation, so the catalog stays quick while admins edit.
- **Access control:** owners by email, staff in a table, and auth middleware on admin routes only.
