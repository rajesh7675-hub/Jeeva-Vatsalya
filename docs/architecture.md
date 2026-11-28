# Jeeva Vatsalya — Administration & Operations Platform
## Architecture, Design System & Operational Specification

### 1. Executive Summary
Jeeva Vatsalya Rescue & Rehabilitation Centre (Bachupally, Hyderabad, Telangana) operates an enterprise-grade digital administration dashboard designed with the visual craft, minimalism, and precision of modern SaaS products (Linear, Stripe, Notion). The platform grants authorized NGO personnel complete operational control over sanctuary census, veterinary interventions, community campaigns, Razorpay financial audits, volunteer networks, and public website content without requiring developer intervention.

---

### 2. Design System Architecture

#### 2.1 Brand Identity Tokens
- **Primary Brand Color**: `#A22C2A` (Deep terracotta crimson red, representing urgent compassion and veterinary rescue).
- **Secondary Brand Color**: `#21201E` (Warm charcoal obsidian, providing high-contrast typography and structured panels).
- **Surface Palette**:
  - Warm Porcelain (`#FAF8F5`) — main canvas background
  - Ivory Cream (`#F4EFEA`) — elevated secondary cards
  - Translucent Slate (`rgba(33, 32, 30, 0.08)`) — micro-borders
  - Obsidian Dark (`#131211` / `#1C1B19`) — deep slate dark mode surfaces
- **Semantic Accents**:
  - Healing Emerald (`#2D6A4F` / `#D8F3DC`): Medical recovery, successful adoptions, live status
  - Attention Amber (`#D97706` / `#FEF3C7`): Pending reviews, critical ward care
  - Critical Ruby (`#DC2626` / `#FEE2E2`): Emergency rescue triage, failed transactions
  - Information Azure (`#1D4ED8` / `#DBEAFE`): Volunteer drives, official notices

#### 2.2 Typography Hierarchy
- **System Display / Headings**: `-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif`
- **Editorial Sub-headings**: Classic serif proportions (`Newsreader`, `Georgia`) for quotes and storytelling milestones
- **Code & IDs**: `JetBrains Mono, SF Mono, Consolas` for unique identifiers (e.g. `JV-2026-D012`, `pay_Oz9x...`, `JV-RCP-2026-0491`)

#### 2.3 Motion & Interaction Tokens
- Spring micro-interactions: tactile button press (`active:scale-[0.98]`)
- Segmented tab slider transitions with smooth background crossfade
- Modal & drawer entrance: cubic-bezier easing (`(0.16, 1, 0.3, 1)`)
- SVG data visualizations with interactive hover tooltips and dynamic polyline calculations

---

### 3. Module Breakdown & Workflows

#### 3.1 Authentication & Multi-Role Perspective Switcher
- Minimalist, high-focus login experience.
- Password peek toggle, remember-me token simulation, and 2FA password recovery.
- One-click Role Switcher allowing immediate evaluation across:
  1. **Super Admin** (Dr. Anirudh Varma)
  2. **Animal Manager** (Priya Chandrashekar)
  3. **Campaign Manager** (Raghavendra Rao)
  4. **Donation Manager** (Sowmya Iyer)
  5. **Content Manager** (Kiran Kumar M.)

#### 3.2 Overview Dashboard (Sanctuary Pulse)
- Live Indian Standard Time (IST) clock calibrated for Hyderabad operations.
- 8 Core Analytics Cards with live sparklines:
  1. *Total Animals Rescued*
  2. *Currently Sheltered*
  3. *Under Treatment (ICU)*
  4. *Available for Adoption*
  5. *Successfully Adopted*
  6. *Active Campaigns*
  7. *Campaign Registrations*
  8. *Total Donations (Razorpay)*
- Interactive Area Trend Chart displaying monthly emergency intake vs. rehabilitation discharge.
- Species census bar chart (Canines, Felines, Equines, Bovines, Avian).
- Live real-time activity stream and direct action shortcuts.

#### 3.3 Animal Management Module
- 7 Sub-views: *All Animals*, *Recently Rescued*, *Under Treatment*, *Recovering*, *Currently Sheltered*, *Available for Adoption*, *Adopted*.
- Dual View Modes: Visual Cards Grid with high-res photography and responsive Data Table.
- Multi-step **Add Animal Intake** modal capturing species, breed, rescue coordinates, medical diagnosis, and photo gallery.
- **Detailed Animal Management Drawer** featuring all 10 canonical sections:
  1. Basic Information
  2. Rescue Story & Circumstances
  3. Medical History & Prescriptions
  4. Treatment Updates (daily weights & vitals)
  5. Rehabilitation Journey (milestone checkboxes)
  6. Photo Albums
  7. Video Library
  8. Adoption Profile (temperament & home suitability)
  9. Virtual Adoption / Sponsorship Goals
  10. Immutable Activity Timeline (Audit Trail)
- **Status Pipeline Transitions**:
  `Rescued` → `Under Treatment` → `Recovering` → `Sheltered` → `Available for Adoption` → `Adopted`
  *(All transitions append historical audit entries and preserve medical records).*

#### 3.4 Campaign & Drive Management
- Sub-views: *All*, *Active*, *Upcoming*, *Completed*, *Drafts*.
- Create Campaign modal with targets, dates, locations, objectives, and capacity caps.
- **Single Hero Spotlight Rule**:
  - Exactly ONE campaign can occupy the primary Hero Spotlight on the public website.
  - Attempting to designate a new hero triggers a modal confirmation that safely demotes the incumbent hero without data loss.
- **Volunteer Registration Roster**:
  - Tracks individual participant headcounts against maximum capacity limits.
  - Interactive search and filter.
  - One-click Attendance Check-in ("Mark Present").
  - Instant CSV export for field coordinators.

#### 3.5 Homepage Studio (Visual CMS)
- Complete control over all 12 public homepage sections:
  1. *Hero Welcome*
  2. *Impact Statistics*
  3. *Our Story*
  4. *Rescue Stories*
  5. *Our Animals*
  6. *Our Campaigns*
  7. *Initiatives*
  8. *Life at Jeeva Vatsalya*
  9. *Get Involved*
  10. *Donate*
  11. *About Us*
  12. *Contact*
- Up/Down rearrangement controls for reordering homepage sections.
- Independent Enable/Disable and Show/Hide switches.
- In-drawer copy and media editor for headlines, descriptions, CTAs, and images.
- **Multi-Device Simulation**: Instant preview toggle across Desktop (1200px), Tablet (768px), and Mobile (375px).
- Separate "Save Draft" and "Publish Changes" controls ensuring changes are never pushed live without confirmation.

#### 3.6 Page Manager
- Governs all 24 public pages across About, Animals, Campaigns, Initiatives, Community, Media, Donations, and Legal.
- 3 Independent Toggles per page:
  1. *Route Accessible* (Enables/disables URL access; content remains safely stored).
  2. *In Navigation* (Controls presence in desktop mega-menus and mobile drawer).
  3. *On Homepage* (Controls homepage feature placement).
- SEO Title, Meta Description, and URL Route Slug editor with live Google Search result preview.

#### 3.7 Media & Reels Library
- Photo and video asset management.
- Integration with "Life at Jeeva Vatsalya" Instagram-style vertical video showcase.
- Tagging and categorisation by animals, campaigns, and sanctuary facilities.

#### 3.8 Financial & Razorpay Dashboard
- Verified gross collections, today's contributions, and transaction ledger.
- Purpose breakdown: Medical Aid, Animal Food, Animal Sponsorship, General Sanctuary.
- Indian 80G tax receipt number generation and verification.
- Tamper-proof policy: Transactions display authenticated backend states; manual overrides are disabled.

#### 3.9 Adoption Screening & 6-Month Care Tracking
- Application review pipeline (New, Under Review, Approved, Completed, Rejected).
- **Mandatory 6-Month Post-Adoption Health Follow-up**:
  - Automatically schedules Month 1 through Month 6 checkpoints upon adoption completion.
  - Verification logs with notes and photo confirmation.

#### 3.10 Website & Organization Settings
- Official brand colors (`#A22C2A` & `#21201E`).
- Verified Bachupally contact coordinates and 24/7 emergency dispatch numbers.
- WhatsApp floating direct chat configuration (`wa.me` integration without intermediate chat panels).
- Public Razorpay Key ID configuration.
- Top emergency broadcast advisory banner.
