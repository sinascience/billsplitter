# Bill Splitter PWA

A Progressive Web App for splitting bills fairly with discount caps. Built with Next.js 14+, TypeScript, and Tailwind CSS.

## Features

✅ **Smart Bill Splitting** - Split bills with discount percentage and maximum cap
✅ **Participant Management** - Add, edit, remove, and toggle participants
✅ **Real-time Calculations** - Live updates as you change values
✅ **Discount Cap Logic** - Automatically redistributes excess discount proportionally
✅ **Shared Fees** - Distribute shipping, service fees, and tax evenly
✅ **Session Management** - Save, edit, duplicate, and delete sessions
✅ **Share Results** - Copy to clipboard or use Web Share API
✅ **PWA Support** - Install as app, works offline
✅ **Responsive Design** - Works on mobile, tablet, and desktop
✅ **Local Storage** - All data stored locally, no backend needed

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PWA**: @ducanh2912/next-pwa
- **Storage**: localStorage (browser)
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Modern web browser

### Installation

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Testing the Calculation Logic

Run the test script to verify calculations:

```bash
bun run test-calc.ts
```

This will test the example scenario from the spec:
- 2 people, 50k each
- 50% discount
- 20k discount cap
- Expected: Each person pays 40k

## Project Structure

```
billsplitter/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Dashboard/home page
│   ├── new/                 # New session page
│   └── session/[id]/        # Session detail page
├── components/              # React components
│   ├── ParticipantForm.tsx
│   ├── DiscountSettings.tsx
│   ├── FeeSettings.tsx
│   ├── ResultsDisplay.tsx
│   ├── CalculationSummary.tsx
│   ├── SessionCard.tsx
│   ├── SessionList.tsx
│   ├── EmptyState.tsx
│   └── ShareDialog.tsx
├── lib/                     # Core logic
│   ├── types.ts            # TypeScript interfaces
│   ├── calculations.ts     # Bill splitting algorithm
│   ├── validation.ts       # Input validation
│   ├── storage.ts          # localStorage wrapper
│   └── utils.ts            # Helper functions
├── hooks/                   # Custom React hooks
│   ├── useLocalStorage.ts
│   └── useBillSession.ts
└── public/                  # Static assets
    ├── manifest.json
    └── icons/
```

## How It Works

### Calculation Algorithm

1. **Calculate theoretical discount** for each active participant
2. **Sum theoretical discounts** and compare with max discount cap
3. **If total exceeds cap**, calculate excess and distribute proportionally
4. **Calculate shared fees** (shipping + service + tax) and distribute evenly
5. **Calculate final bill** for each participant

### Example

**Input:**
- Person A: Rp 50,000
- Person B: Rp 50,000
- Discount: 50%
- Max Cap: Rp 20,000

**Calculation:**
- Total: Rp 100,000
- Theoretical discount: Rp 50,000 (50%)
- Actual discount: Rp 20,000 (capped)
- Excess: Rp 30,000 (redistributed)
- Each person pays: Rp 40,000

## Features in Detail

### Session Management
- Create new sessions with custom names
- Edit existing sessions
- Duplicate sessions for recurring scenarios
- Delete sessions
- Search and filter sessions

### Participant Management
- Add participants with name and item price
- Edit participant details inline
- Toggle participants active/inactive
- Remove participants
- Real-time validation

### Discount & Fees
- Set discount percentage (0-100%)
- Set maximum discount cap
- Add shipping cost
- Add service fee
- Optional tax percentage

### Results & Sharing
- Individual breakdown per participant
- Summary with totals and verification
- Copy results to clipboard
- Share via Web Share API (mobile)
- Responsive table/card layout

### PWA Features
- Install as standalone app
- Offline functionality
- App icons and splash screen
- Service worker caching

## Browser Support

- Chrome/Edge (Chromium) - Full support
- Firefox - Full support
- Safari (iOS/macOS) - Full support
- Mobile browsers - Full support

## Currency Format

- Default: IDR (Indonesian Rupiah)
- Format: Rp 50.000 (thousand separators)
- Rounding: Exact (no rounding to nearest 100/1000)

## Development

### Key Files to Understand

1. **lib/calculations.ts** - Core bill splitting algorithm
2. **lib/storage.ts** - localStorage persistence
3. **hooks/useBillSession.ts** - Session state management
4. **components/ParticipantForm.tsx** - Participant UI

### Adding New Features

1. Update types in `lib/types.ts`
2. Implement logic in `lib/` directory
3. Create/update components in `components/`
4. Update pages in `app/` directory

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
