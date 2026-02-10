# RAIN CRM - Interactive 3D Homepage

A next-generation CRM landing page featuring a fully interactive 3D experience built with **React**, **Three.js**, and **React Three Fiber**.

![Preview](https://github.com/Sortedsinghal/Rain-CRM/assets/placeholder/preview.png)
*(Note: Replace with an actual screenshot)*

## 🚀 Features

- **Interactive 3D Orbit System**: 
  - Central "Neural Core" with floating particles.
  - Orbiting feature modules (WhatsApp, Cold Email, Data Scraper).
  - "Planetary" motion: Modules orbit the core while spinning on their own axis.
- **Physics-Based Interaction**:
  - **Manual Rotation**: Drag anywhere to spin the satellite ring.
  - **Locked Camera**: Camera angle is fixed for a perfect composition, but allows interactive rotation of the model.
  - **Click-to-Select**: Click a module to focus; click the background to deselect.
- **Premium UI/UX**:
  - **Glassmorphism**: Frosted glass labels and UI elements.
  - **Dynamic Content**: Hero text changes based on the selected 3D module.
  - **Smooth Transitions**: Powered by `framer-motion` and `maath` for seamless state changes.
- **Visual Polish**:
  - **3D Icons**: Integrated `lucide-react` icons (Phone, Mail, Database) rendered as glowing 3D objects.
  - **Starry Background**: subtle, animated star field for depth.
  - **Post-Processing**: Bloom effects for a neon, futuristic look.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **3D Engine**: [Three.js](https://threejs.org/)
- **3D Abstractions**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (R3F) + [Drei](https://github.com/pmndrs/drei)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (UI) + [Maath](https://github.com/pmndrs/maath) (3D damping)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sortedsinghal/Rain-CRM.git
   cd Rain-CRM
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Project Structure

- `src/components/Experience.jsx`: Main 3D scene logic, including the orbit system, manual drag controls, and module rendering.
- `src/components/UI.jsx`: 2D overlay interface that reacts to the 3D state.
- `src/App.jsx`: Canvas setup, lights, and post-processing effects.

## 📄 License

MIT
