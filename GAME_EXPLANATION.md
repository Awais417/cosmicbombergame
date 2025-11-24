# Cosmic Bomber - Game Flow & Mechanics Explanation

## 🎮 Game Overview

**Cosmic Bomber** is a 2D top-down action-adventure game built with Phaser 3, React, and TypeScript. The game features a player character exploring a pixel-art forest world, fighting enemies, collecting treasure, and managing resources.

---

## 🎯 Core Gameplay Flow

### 1. **Game Initialization**
- The game starts at `/home` route (HomePage)
- Phaser game engine initializes with multiple scenes:
  - **MainScene**: Main game world with map, player, enemies
  - **UserInterface**: UI overlay (health, coins, buttons)
  - **JoyStickInterface**: Virtual joystick for mobile controls
  - **Preloader**: Loads game assets
  - **GameOver**: Shows when player dies

### 2. **Game World Setup**
- **Map**: Forest tilemap (`forest01.json`) with multiple layers:
  - Ground layer (walkable grass)
  - Walls layer (collision boundaries)
  - Upper walls layer (visual depth)
- **Player Spawn**: Player character spawns at designated position from map
- **Enemies**: Green lizard enemies (`Lizard01`) spawn at predefined positions
- **Treasure Chests**: Brown chests placed around the map for collection

---

## 🎮 Player Mechanics

### **Movement**
- **Controls**:
  - **Desktop**: Arrow keys (↑ ↓ ← →)
  - **Mobile**: Virtual joystick (bottom-left corner)
- **Movement Speed**: 140 pixels/second
- **Collision**: Player collides with walls, ground boundaries, and enemies

### **Combat System**
- **Weapon**: Flying Knife (if player has weapon in inventory)
- **Attack**: Press **SPACE** or tap the knife button (bottom-right)
- **Cooldown**: 750ms between throws
- **Knife Behavior**:
  - Throws in direction player is facing
  - Destroys on wall/environment collision
  - Can hit and damage enemies

### **Health System**
- **Max Health**: 14 HP (or based on `userdata.hp_max` from store)
- **Health Display**: Heart icons in top-left (each heart = 2 HP)
  - Full heart = 2 HP
  - Half heart = 1 HP
  - Empty heart = 0 HP
- **Damage**: 
  - Player takes 1 damage when touching enemies
  - Player gets pushed back and tinted red when damaged
  - Invincibility period: 1 second after damage
- **Death**: When health reaches 0, player dies and GameOver scene appears

### **Treasure Collection**
- **Chests**: Brown treasure chests scattered around the map
- **Collection**: Walk into a chest to activate it, then press **SPACE** to open
- **Rewards**: Each chest gives 1-5 coins (random)
- **Coin Display**: Shown in top-left UI (coin icon + number)

---

## 👾 Enemy Mechanics

### **Lizard Enemies (Lizard01)**
- **Behavior**: Random movement pattern
  - Changes direction every 1 second
  - Moves in 8 directions (up, down, left, right, diagonals)
  - Speed: 100 pixels/second
- **Health**: 2 HP per lizard
- **Combat**:
  - Player takes damage on contact
  - Lizard takes 1 damage when hit by flying knife
  - Dies after 2 hits
  - Death animation plays, then disappears after 1 second
- **Collision**: Lizards collide with walls and change direction

---

## 🗺️ Navigation & UI

### **Bottom Navigation Bar**
The game has 5 main pages accessible via bottom navigation:

1. **🏠 Home** (`/home`)
   - Main game screen with Phaser game
   - Where all gameplay happens

2. **🛒 Shop** (`/shop`)
   - Purchase items, weapons, upgrades
   - Uses coins/wonder currency

3. **💰 Earn** (`/earn`)
   - Ways to earn coins/rewards
   - May include ads, tasks, etc.

4. **🎁 Offers** (`/offers`)
   - Special offers and deals
   - Fetches from API: `tg-server-dev.prheroes.nwaygames.com/v1/offers`
   - ⚠️ **Note**: Currently shows network error (server not reachable)

5. **👑 Rank** (`/rank`)
   - Leaderboard/ranking system
   - Player statistics

### **Top UI Elements**
- **User Avatar**: Top-left with level badge
- **Star Coins**: Top-right (main currency)
- **Wonder Currency**: Top-right (secondary currency)

---

## 🔄 Game Loop & Events

### **Update Cycle**
1. **MainScene.update()**: Runs every frame
   - Updates player movement
   - Removes out-of-bounds flying knives
   - Handles player input

2. **Collision Detection**:
   - Player ↔ Walls/Ground
   - Player ↔ Enemies (damage)
   - Player ↔ Chests (collection)
   - Flying Knives ↔ Walls (destroy)
   - Flying Knives ↔ Enemies (damage)

3. **Event System**:
   - `PlayerHealthChanged`: Updates health UI
   - `PlayerCoinsChanged`: Updates coin counter
   - Events emitted via `EventCenter` (scene communication)

---

## 🐛 Known Issues (From Console)

1. **Health Display Error**:
   - Error: `Cannot read properties of undefined (reading 'each')`
   - **Cause**: Health may be `NaN` if `userdata.hp_max` is undefined
   - **Fix**: Added null check in `handlePlayerHealthChanged`

2. **Network Error**:
   - `ERR_NAME_NOT_RESOLVED` for offers API
   - **Cause**: Server `tg-server-dev.prheroes.nwaygames.com` not reachable
   - **Impact**: Offers page cannot load data

3. **Player Health NaN**:
   - Console shows "player health NaN"
   - **Cause**: `store.getState().user.userdata.hp_max` may be undefined/null
   - **Impact**: Health system may not work correctly

---

## 🎯 How to Play

1. **Start**: Navigate to `/home` (default route)
2. **Move**: Use arrow keys or virtual joystick
3. **Attack**: Press SPACE or tap knife button to throw knives at enemies
4. **Collect**: Walk into chests and press SPACE to open them
5. **Survive**: Avoid enemy contact to prevent damage
6. **Explore**: Navigate through the forest map
7. **Shop**: Use collected coins in Shop page
8. **Progress**: Level up and unlock new content

---

## 🛠️ Technical Architecture

### **Tech Stack**
- **Frontend**: React 18 + TypeScript
- **Game Engine**: Phaser 3.80.1
- **State Management**: Redux Toolkit + Zustand
- **Routing**: React Router v6
- **UI Framework**: Chakra UI
- **Build Tool**: Vite

### **Key Files**
- `MainScene.ts`: Main game logic
- `Player/index.ts`: Player character class
- `Lizard01.ts`: Enemy AI
- `TreasureChest.ts`: Collectible items
- `UserInterface.ts`: UI overlay scene
- `JoyStickInterface.ts`: Mobile controls

### **Data Flow**
1. Redux store manages user data (coins, level, health, weapon)
2. Phaser scenes communicate via EventCenter
3. React components wrap Phaser game instance
4. Navigation handled by React Router

---

## 📝 Summary

**Cosmic Bomber** is a classic top-down action game where you:
- ⚔️ Fight enemies with flying knives
- 💰 Collect coins from treasure chests
- 🏥 Manage your health carefully
- 🗺️ Explore a pixel-art forest world
- 🛒 Spend coins in the shop
- 📊 Track your progress and rank

The game combines real-time action gameplay with a meta-progression system through the shop and offers pages.

