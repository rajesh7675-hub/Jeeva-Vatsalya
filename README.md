# Jeeva Vatsalya Rescue & Rehabilitation Centre
## Enterprise Administration & Digital Operations Dashboard

> **Bachupally, Hyderabad, Telangana, India**  
> *"Every Life Deserves a Second Chance"*  
> **Brand Palette:** Primary `#A22C2A` (Deep Terracotta Red) | Secondary `#21201E` (Warm Charcoal Obsidian)

---

### Overview
This repository contains the production-grade administrative dashboard and digital operations platform for **Jeeva Vatsalya Rescue & Rehabilitation Centre**. Built with a mobile-first, enterprise SaaS aesthetic inspired by the interaction models of **Linear**, **Stripe**, and **Notion**, the platform provides complete visual and operational control over:

1. **Animal Rescue & Clinical Care Pipeline**: Rescued, Under Treatment, Recovering, Sheltered, and Adoption profiles with 10-tab medical history and vital logs.
2. **Campaigns & Community Drives**: Feeding drives, vaccination campaigns, volunteer registration limits, and the single-selection **Main Hero Spotlight** with replacement confirmation.
3. **Homepage Studio (Visual CMS)**: Drag-and-drop ordering of all 12 homepage sections, inline content editor, and responsive viewport simulations (Desktop, Tablet, Mobile).
4. **Page Visibility Manager**: 3-tier independent visibility controls (Route Enabled, In Navigation, On Homepage) across 24 public pages with SEO preview.
5. **Media & Reels Showcase**: Central library with "Life at Jeeva Vatsalya" vertical reel curation.
6. **Financial Analytics & Razorpay Settlement**: Verified transaction ledgers, 80G tax receipt tracking, and tamper-proof payment verification.
7. **Adoption Screening & 6-Month Care Tracking**: Post-adoption welfare tracking across Month 1 through Month 6.
8. **Role-Based Governance**: Multi-role perspectives (Super Admin, Animal Manager, Campaign Manager, Donation Manager, Content Manager).
9. **Website Settings**: Direct WhatsApp floating chat (`wa.me`), emergency ambulance numbers, and organization metadata.

---

### Technology Stack
- **Framework**: [Next.js](https://nextjs.org/) (App Router) + React 18
- **Language**: TypeScript (Strict mode enabled)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with bespoke organic tokens and porcelain surfaces
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animation**: Micro-interactions, spring physics, and SVG data graphics
- **Payment Infrastructure**: Razorpay

---

### Getting Started

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

#### 3. Administrative Login
- **Default Email**: `anirudh@jeevavatsalya.org`
- Use the **Quick Role Demonstration** shortcuts on the login screen to switch between *Super Admin*, *Animal Manager*, *Campaign Manager*, and *Donation Manager*.

---

### Folder Structure
```
NGO/
├── public/
│   └── images/
│       └── brand-guide.jpg        # Official Jeeva Vatsalya brand card & logo
├── docs/
│   └── architecture.md            # Complete architecture and PRD mapping
├── src/
│   ├── app/
│   │   ├── globals.css            # Custom porcelain surfaces & scrollbars
│   │   ├── layout.tsx             # Root layout with AdminProvider
│   │   ├── page.tsx               # Primary dashboard entry
│   │   └── admin/page.tsx         # Direct /admin route
│   ├── components/
│   │   ├── ui/                    # Design System components
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Charts.tsx
│   │   │   ├── ConfirmationDialog.tsx
│   │   │   ├── Drawer.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── Tabs.tsx
│   │   │   └── Toast.tsx
│   │   └── admin/                 # Operational Admin Modules
│   │       ├── AddAnimalModal.tsx
│   │       ├── AdminHeader.tsx
│   │       ├── AdminLogin.tsx
│   │       ├── AdminShell.tsx
│   │       ├── AdminSidebar.tsx
│   │       ├── AdoptionManager.tsx
│   │       ├── AnimalDetailDrawer.tsx
│   │       ├── AnimalManager.tsx
│   │       ├── CampaignManager.tsx
│   │       ├── CampaignRegistrationsModal.tsx
│   │       ├── CreateCampaignModal.tsx
│   │       ├── DashboardOverview.tsx
│   │       ├── DonationDashboard.tsx
│   │       ├── EnquiryManager.tsx
│   │       ├── GlobalSearchModal.tsx
│   │       ├── HomepageStudio.tsx
│   │       ├── MediaLibrary.tsx
│   │       ├── PageManager.tsx
│   │       ├── QuickActionsModal.tsx
│   │       ├── RoleManager.tsx
│   │       ├── SettingsManager.tsx
│   │       ├── SponsorshipManager.tsx
│   │       └── VolunteerManager.tsx
│   ├── lib/
│   │   ├── mock-data.ts           # Realistic sanctuary operational data
│   │   └── store.tsx              # Interactive state management & persistence
│   └── types/
│       └── index.ts               # Strict TypeScript models
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```
