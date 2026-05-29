# Crypto Tax Harvesting Dashboard

Welcome to my implementation of the **Crypto Tax Harvesting Dashboard**. I built this pixel-perfect, fintech-grade single-page application to simulate professional enterprise SaaS tax harvesting workflows. The dashboard computes dynamic tax harvesting offsets in real-time as users interact with their holdings list.

---

## 🛠️ Features I Implemented

1. **Pixel-Perfect SaaS Layout**: Created a clean card-based layout featuring a custom navigation bar, collapsible legal notes, and a responsive holdings list.
2. **Interactive "How it works?" Tooltip**: Added a custom interactive tooltip beside the page heading. It activates on hover for desktop users and on click for mobile users, complete with a click-outside event listener to auto-dismiss the popup. It explains the harvesting mechanism in exactly 3 lines with a clean vector info icon.
3. **Clean Vector Brand Logos**: Replaced generic circle wrappers with high-fidelity, transparent-background brand logos for Bitcoin (BTC), Ethereum (ETH), Tether (USDT), Polygon (MATIC), Solana (SOL), and Cardano (ADA). I made sure the Bitcoin "B" logo stands straight and upright to fit perfectly with the design guidelines.
4. **Default Light Mode (White)**: Configured the application theme to default to Light Mode upon first opening (ignoring system preferences to prevent jarring dark starts), while still supporting full toggle caching to Dark Mode.
5. **Real-time Tax Calculations**: Created a central calculation engine that dynamically recalculates tax offsets, gains, and projected tax savings as individual holding assets are checked.
6. **Robust Network Simulation**: Configured asynchronous mockup GET requests with a 1-1.5 second loading latency, including full skeleton shimmers and an interactive error-retry state.

---

## 🚀 Tech Stack

- **Core Framework**: React (Vite-powered ES6 modules)
- **Styling**: Vanilla CSS (CSS variables design token system + keyframe shimmers)
- **Animations**: Framer Motion (accordion slides, spin transitions, custom checkbox fades)
- **Icons**: Lucide React (vector assets)
- **State Management**: Centralized React Context API (toggles, selections, limits, calculations)
- **APIs**: Asynchronous promise-based API simulation with loading states

---

## 📦 Project Structure

```
src/
├── components/          # Reusable visual UI components
│   ├── CryptoIcon.jsx   # Premium vector brand icons (BTC, ETH, USDT, MATIC, SOL, ADA)
│   ├── DisclaimerAccordion.jsx # Collapsible regulatory notes (collapsed by default)
│   ├── ErrorFallback.jsx       # Retryable connection fallback block
│   ├── HoldingsRow.jsx  # Interactive row entry with keyboard accessibility
│   ├── HoldingsTable.jsx # Sticky table column responsive calculator
│   ├── Navbar.jsx       # Top bar with branding and theme switcher
│   ├── PageHeader.jsx   # Underlined header containing the custom tooltip
│   ├── SkeletonLoader.jsx # Pulsating shimmer SaaS loader skeletons
│   ├── ThemeToggle.jsx  # Spring rotating theme toggle button
│   └── Tooltip.jsx      # Hover tooltip fallback bubbles
├── pages/               # High-level route pages
│   └── Dashboard.jsx    # Mounts loaders, error fallbacks, and success containers
├── hooks/               # Custom hooks
│   └── useDashboard.js  # Facade hook to read and dispatch Context state
├── context/             # Global contexts
│   ├── DashboardContext.jsx # Central dashboard and calculation state
│   └── ThemeContext.jsx # Theme switcher cache system
├── services/            # Mock API client endpoints
│   └── mockApi.js       # Asynchronous Promise API client
├── mock/                # Raw local static JSON databases
│   ├── capitalGains.json # Baseline gains profits/losses
│   └── holdings.json    # Initial holdings data list
├── utils/               # Math/formatting utility functions
│   └── taxCalculator.js # True tax offset calculations & currency formats
├── App.jsx              # Wraps route page and hooks providers
├── App.css              # Shimmer loader, focus states, and component styles
├── index.css            # Standard CSS Custom Property styling systems
└── main.jsx             # React entry point
```

---

## 🛠️ Local Installation & Development

To launch the project locally:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) and `npm` installed.

### 1. Clone & Navigate to Workspace
```bash
cd c:\Users\chara\OneDrive\Documents\KoinX
```

### 2. Install Project Dependencies
Installs React core alongside Framer Motion and Lucide React:
```bash
npm install
```

### 3. Run Dev Server
Launch Vite's development server (configured to run on port **3000**):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
Compiles optimized, static assets into the `dist/` directory:
```bash
npm run build
```

---

## 📈 Tax Harvesting Business Logic & Calculations

The calculator uses customized unique figures to represent transaction holdings:

### Baseline Pre-Harvesting (Pre-loaded from API):
- **Short-Term (ST)**: Profits: `$2,480` | Losses: `$930` | `Net ST = Profits - Losses = $1,550`
- **Long-Term (LT)**: Profits: `$1,650` | Losses: `$780` | `Net LT = Profits - Losses = $870`
- **Total Realised Capital Gains**: `ST Net + LT Net = $2,420`

### Dynamic After-Harvesting Logic:
When a row is checked:
- If `Short-Term gain > 0`: Add directly to `After-Harvest ST Profits`.
- If `Short-Term gain < 0`: Add the absolute value directly to `After-Harvest ST Losses`.
- If `Long-Term gain > 0`: Add directly to `After-Harvest LT Profits`.
- If `Long-Term gain < 0`: Add the absolute value directly to `After-Harvest LT Losses`.

*Example Offset Math*:
Selecting **Ethereum (ETH)** (which contains a short-term loss of `-$1,800` and a long-term loss of `-$2,400`):
- **After-Harvest ST Losses**: `930 + 1,800 = $2,730`
- **After-Harvest LT Losses**: `780 + 2,400 = $3,180`
- **After-Harvest ST Net**: `2,480 - 2,730 = -$250`
- **After-Harvest LT Net**: `1,650 - 3,180 = -$1,530`
- **After-Harvest Effective Gains**: `-$250 + (-$1,530) = -$1,780`
- **Total Projected Tax Savings**: `Pre Realised Gains - After Effective Gains = 2,420 - (-1,780) = $4,200`

---

## 📱 Mobile Responsiveness & Accessibility (a11y)
- **Mobile Sticky Layout**: The first column (checkbox) and the second column (Asset Details) remain **sticky on mobile viewports** while the remaining metrics slide horizontally, preventing column squashing.
- **Keyboard Access**: Checkbox containers implement tab focusing (`tabIndex={0}`), ARIA checkbox bindings (`role="checkbox"`, `aria-checked`), and respond to `Space` and `Enter` key presses.
- **Accessible Outline**: Focus states implement a high-contrast `2px outline var(--color-primary-blue)` with offset spacing for visual clarity.
