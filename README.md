# 🏔️ Everest Climb Game

A push-your-luck style digital card game where players attempt to climb Mount Everest by flipping progress and hazard cards. The goal is to reach the summit (29,000 ft) by drawing cards from zone-specific decks.

## 🎮 Game Overview

- **Zone-Based Decks**: Unique card decks per elevation zone with different hazards and progress values
- **Push-Your-Luck Mechanic**: Draw cards to climb higher. Duplicate progress cards or certain hazards bust your turn
- **Summit Shield**: Acts as a one-time wildcard to prevent a bust from a duplicate card (used once per turn)
- **Checkpoint System**: Players bank progress at elevation-based camps. Busting drops them to the start of the zone
- **Victory Condition**: First to bank 29,000 ft wins

## 🏔️ Mountain Zones

| Zone Name | Elevation Range | Deck Traits |
|-----------|----------------|-------------|
| Base Camp | 17,500 – 20,000 ft | Large progress cards, low risk |
| Icefall | 20,000 – 22,000 ft | Mid progress cards, mild hazards |
| Western Cwm | 22,000 – 24,000 ft | Balanced mix, events start triggering |
| Lhotse Face | 24,000 – 26,000 ft | Small progress cards, more risk |
| Death Zone | 26,000 – 29,000 ft | High hazard cards, rare big progress |

## 🎯 Checkpoints (Auto Bank)

- **Base Camp**: 17,500 ft
- **Camp 1**: 20,000 ft
- **Camp 2**: 22,000 ft
- **Camp 3**: 24,000 ft
- **Camp 4**: 26,000 ft

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd everest-climb-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🎮 How to Play

1. **Start Turn**: Click "Start Turn" to begin your climbing attempt
2. **Draw Cards**: Click "Draw Card" to flip a card and gain elevation
3. **Push Your Luck**: Continue drawing cards to climb higher, but beware of busts!
4. **End Turn**: Click "End Turn" to bank your progress at your current elevation
5. **Summit Shield**: Use your Summit Shield to prevent a duplicate progress card bust
6. **Win**: Be the first player to reach 29,000 ft!

### Bust Conditions

- **Duplicate Progress Cards**: Drawing the same progress card twice in one turn
- **Bust Hazards**: Certain hazard cards cause immediate busts
- **Fall Hazards**: Some hazards cause you to fall back to zone start

## 🛠️ Technology Stack

- **React 18** with TypeScript
- **Zustand** for state management
- **Framer Motion** for animations
- **Tailwind CSS** for styling
- **Vite** for build tooling

## 📁 Project Structure

```
everest-climb-game/
├── src/
│   ├── components/     # UI components (Card, Mountain, HUD)
│   ├── screens/        # Game screens (GameScreen)
│   ├── store/          # Game state management (gameStore)
│   ├── data/           # Card types and deck configurations
│   ├── utils/          # Game logic utilities
│   └── App.tsx         # Main application component
├── public/             # Static assets
└── README.md           # This file
```

## 🎨 Features

- **Visual Mountain**: Interactive mountain visualization with zones and checkpoints
- **Animated Cards**: Smooth card flip animations with Framer Motion
- **Player Markers**: Visual representation of player positions on the mountain
- **Responsive Design**: Mobile-first design that works on all devices
- **Real-time Updates**: Live game state updates with Zustand
- **Bust Detection**: Automatic bust detection and handling
- **Checkpoint Banking**: Automatic progress banking at checkpoints

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 📦 Build

Build the project for production:
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Future Enhancements

- [ ] Multiplayer support
- [ ] AI players
- [ ] Power-ups and special abilities
- [ ] Mobile app version
- [ ] Sound effects and music
- [ ] Leaderboards
- [ ] Custom card decks
- [ ] Tournament mode
