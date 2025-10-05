# 🚀 HABINETICS

**AI-Powered Space Habitat Design Simulator for NASA Space Apps Challenge 2025**

![HABINETICS Banner](https://img.shields.io/badge/NASA-Space%20Apps%202025-blue?style=for-the-badge&logo=nasa)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-3D-orange?style=for-the-badge&logo=three.js)

---

## 🌟 What is HABINETICS?

**HABINETICS** is an advanced, AI-powered web application for designing space habitats for NASA missions to the **Moon**, **Mars**, and **Orbital stations**. It combines cutting-edge artificial intelligence, real-time environmental simulations, and NASA-grade safety protocols to help mission planners create optimal living spaces for astronauts.

### 🎯 Project Purpose

HABINETICS addresses the critical challenge of designing safe, comfortable, and efficient habitats for long-duration space missions. By leveraging AI and real-time validation, the platform ensures that every habitat design meets NASA's rigorous standards while maximizing crew wellbeing.

---

## ✨ Complete Feature List

### 1. 🎮 Mission Management System

- ✅ Create custom space missions
- ✅ Select destination (Moon, Mars, Orbit)
- ✅ Configure crew size (2-12 astronauts)
- ✅ Set mission duration (14-365 days)
- ✅ Choose habitat type (Metallic, Inflatable, Modular, In-Situ)
- ✅ Mission dashboard with statistics
- ✅ Design history and versioning

### 2. 🏗️ Interactive 2D Layout Builder

- ✅ **11 Module Types:**
  - 🛏️ Sleep Quarters
  - 🌬️ Life Support
  - 🔬 Laboratory
  - 💪 Gym
  - 🍽️ Kitchen
  - 🚿 Hygiene
  - 📦 Storage
  - ⚕️ Medical Bay
  - 🎮 Command Center
  - 🌱 Greenhouse
  - 💧 Water Recycling

- ✅ Drag-and-drop positioning
- ✅ Manual size adjustment (width/height controls)
- ✅ Rotate modules (45° increments)
- ✅ Delete and modify modules
- ✅ Real-time grid positioning
- ✅ Visual module indicators (icons, colors, dimensions)
- ✅ Collision detection

### 3. 🤖 AI Auto-Layout Generator

- ✅ Analyzes mission parameters
- ✅ Generates optimal starting layouts
- ✅ Positions modules based on NASA rules
- ✅ Considers crew size, duration, destination
- ✅ Ensures proper spacing and adjacency
- ✅ Includes all critical systems
- ✅ One-click generation

### 4. 🧠 Multi-Perspective AI Analysis (3 Expert Advisors)

#### Engineer Advisor 🤖
- Power system analysis
- Redundancy recommendations
- Structural integrity checks
- Equipment placement optimization
- Backup system suggestions

#### Doctor Advisor 🩺
- Crew physical health assessment
- Mental wellbeing analysis
- Exercise and medical access evaluation
- Hygiene facility placement
- Air quality recommendations

#### Architect Advisor 🧱
- Space utilization optimization
- Module adjacency and flow
- Privacy and social zones
- Aesthetic comfort suggestions
- Expansion potential analysis

### 5. 🌍 Real-Time Environmental Simulation

#### O₂ Balance Monitor
- Production vs consumption calculations
- Real-time kg/day tracking
- Greenhouse contribution analysis
- Crew consumption modeling
- Live balance percentage

#### Power Usage System
- Real-time kW tracking
- Per-crew power calculations
- Module power contribution
- Load distribution analysis
- Efficiency recommendations

#### Thermal Stability
- Temperature regulation monitoring
- Power load heat generation
- Stability percentage scoring
- Real-time fluctuation tracking

#### Waste Recycling
- Water recycling percentage
- Greenhouse contribution
- System efficiency analysis
- Resource loop tracking

#### Crew Comfort Index
- Volume per crew calculations
- Psychological wellbeing score
- Privacy and social space assessment
- Exercise and recreation factors
- Overall comfort percentage

#### Visual Dashboard
- 5-axis radar chart
- Real-time metric updates
- Color-coded status indicators
- Progress bars for each system
- System overview visualization

### 6. 🔬 NASA-Grade Validation Engine

#### Critical Volume Rules
- 25m³ minimum per crew member (NASA standard)
- 35m³ recommended for comfort
- Real-time volume calculations
- Per-crew volume tracking

#### Essential Systems Check
- Life Support (mandatory)
- Sleep Quarters (mandatory)
- Hygiene Facilities (mandatory)
- Kitchen/Food Prep
- Medical Bay (for 4+ crew)
- Storage areas

#### Adjacency Rules
- Gym cannot share wall with Sleep (noise isolation)
- Sleep should be away from Kitchen
- Medical Bay must be centrally accessible
- Command Center central positioning
- Food storage within 15m of Life Support

#### Duration-Based Requirements
- Water recycling for missions > 30 days
- Backup Life Support for missions > 90 days
- Greenhouse recommended for long missions
- Redundancy systems for extended duration

#### 6 Scoring Metrics
- Safety Score (0-100)
- Comfort Score (0-100)
- Efficiency Score (0-100)
- Accessibility Score (0-100)
- Redundancy Score (0-100)
- Overall Score (average)

#### Real-Time Validation
- Critical issues (red alerts)
- Warnings (yellow alerts)
- Success confirmations (green)
- Detailed issue descriptions
- Fix recommendations

### 7. 🎨 3D Visualization System

- ✅ Three.js-powered 3D rendering
- ✅ Realistic lighting (ambient, directional, point lights)
- ✅ Shadow casting and receiving
- ✅ Module glow effects
- ✅ Auto-rotate camera mode
- ✅ Manual zoom in/out controls
- ✅ Camera reset functionality
- ✅ Interactive 3D preview
- ✅ Real-time module animations

### 8. 💾 Data Persistence

- ✅ Save complete habitat designs
- ✅ Store validation data
- ✅ Preserve AI recommendations
- ✅ Mission history tracking
- ✅ Layout versioning
- ✅ Export mission reports
- ✅ Design comparison tools

### 9. 📊 Export & Import Features

- ✅ **PDF Export:** Complete mission report with:
  - Mission summary
  - Validation scores
  - Environmental metrics
  - Module distribution
  - AI recommendations
  - Professional formatting

- ✅ **JSON Export:** Full design data for:
  - Backup and restore
  - Team collaboration
  - Version control
  - Design sharing

- ✅ **JSON Import:** Load previous designs

### 10. 🎯 User Interface Features

- ✅ Premium space-themed design
- ✅ Dark gradient backgrounds
- ✅ Glass-morphism effects
- ✅ Neon accent colors (cyan, purple, blue)
- ✅ Smooth animations and transitions
- ✅ Responsive design (mobile-friendly)
- ✅ Real-time feedback
- ✅ Loading states and progress indicators
- ✅ Error handling and validation
- ✅ Intuitive navigation

---

## 🏗️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Three.js** - 3D visualization
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for Three.js
- **Recharts** - Data visualization charts
- **Lucide React** - Beautiful icons

### State Management
- **Zustand** - Lightweight state management
- **Zustand Persist** - LocalStorage persistence

### Export/Import
- **jsPDF** - PDF generation
- **html2canvas** - Canvas screenshots

### Development
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/habinetics.git
cd habinetics
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server:**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

---

## 📖 How to Use HABINETICS

### Step 1: Mission Configuration

1. Navigate to **Mission Setup**
2. Enter mission name
3. Select destination (Moon/Mars/Orbit)
4. Choose habitat type
5. Set crew size (slider 2-12)
6. Set mission duration (slider 14-365 days)
7. Click **"Start Designing"**

### Step 2: Layout Design

- **Auto-Generate:** Click "Auto-Generate" for AI-created optimal layout
- **Manual Design:** Add modules from left panel
- **Positioning:** Drag modules to desired locations
- **Resizing:** Use resize handle or settings button for manual size control
- **Rotation:** Click rotate button (45° increments)
- **Validation:** Watch real-time validation panel for issues

### Step 3: Environmental Monitoring

- Monitor O₂ balance in real-time
- Track power usage per crew
- Check thermal stability
- View waste recycling percentage
- Assess crew comfort index
- Review radar chart overview

### Step 4: AI Analysis

1. Click **"AI Analyze"** button
2. Wait for 3 expert perspectives
3. Review Engineer recommendations
4. Check Doctor health suggestions
5. Read Architect design advice
6. Implement suggestions as needed

### Step 5: Validation & Optimization

- Review critical issues (red alerts)
- Address warnings (yellow alerts)
- Check all 6 scoring metrics
- Ensure essential systems present
- Verify adjacency rules
- Confirm volume requirements

### Step 6: 3D Preview

- View habitat in 3D visualization
- Enable auto-rotate mode
- Zoom in/out for details
- Inspect module placement
- Verify spatial relationships

### Step 7: Save & Export

1. Click **"Save Design"**
2. Review final scores
3. Export mission report (PDF)
4. Export design data (JSON)
5. View in Mission Gallery
6. Compare with other designs

---

## 🎯 NASA Validation Standards

HABINETICS implements real NASA habitat requirements:

### Volume Requirements
- **Minimum:** 25m³ per crew member
- **Recommended:** 35m³ per crew member
- **Optimal:** 40m³+ per crew member

### Essential Systems
- Life Support (oxygen generation)
- Sleep quarters (privacy)
- Hygiene facilities
- Food preparation
- Medical bay (4+ crew)
- Exercise equipment
- Water recycling (30+ days)

### Safety Rules
- Backup life support (90+ days)
- Emergency evacuation routes
- Fire suppression systems
- Radiation shielding
- Pressure integrity

---

## 🚀 Why HABINETICS Wins

✅ **Fully Functional AI** - Actually generates layouts and analyzes designs  
✅ **NASA-Realistic** - Based on actual space habitat requirements  
✅ **Real-Time Simulations** - O₂, power, thermal, waste calculations  
✅ **Multi-Perspective Analysis** - 3 expert AI advisors  
✅ **Beautiful UI** - Premium space theme with professional design  
✅ **Complete System** - End-to-end solution from setup to validation  
✅ **Data-Driven** - 11 real metrics, 6 validation scores  
✅ **3D Visualization** - Interactive Three.js rendering  
✅ **Manual Controls** - Precise size and position adjustments  
✅ **Persistent Data** - Save and compare multiple designs  

---

## 🎨 Design Philosophy

HABINETICS follows a **NASA-inspired design language**:

- **Dark cosmic gradients** - Evokes space environment
- **Glass-morphism** - Modern, futuristic aesthetic
- **Neon accents** - High-tech control panel feel
- **Smooth animations** - Professional, polished experience
- **Clear hierarchy** - Easy to navigate and understand
- **Responsive layout** - Works on all devices

---

## 📊 Project Statistics

- **11** Module Types
- **3** AI Expert Advisors
- **6** Validation Scores
- **8** Live Environmental Metrics
- **3** Destinations (Moon, Mars, Orbit)
- **4** Habitat Types
- **2-12** Crew Size Range
- **14-365** Mission Duration Range (days)

---

## 🤝 Contributing

This project was developed for the **NASA Space Apps Challenge 2025**. 

### Team
- **Developer:** [Your Name/Team Name]
- **Event:** NASA Space Apps Challenge 2025
- **Theme:** Your Home in Space

---

## 📄 License

This project is created for the NASA Space Apps Challenge 2025.

---

## 🙏 Acknowledgments

- **NASA** - For inspiring space exploration
- **Space Apps Challenge** - For the amazing opportunity
- **Open Source Community** - For incredible tools and libraries

---

## 📞 Contact

For questions or feedback about HABINETICS:

- **GitHub:** [Your GitHub Profile]
- **Email:** [Your Email]
- **LinkedIn:** [Your LinkedIn]

---

## 🌌 Future Enhancements

Potential features for future versions:

- 🧬 **Bio-Loop Integration** - Simulate CO₂ ↔ plant ↔ O₂ cycle
- 🛰️ **NASA Data Integration** - Real telemetry from ISS/Gateway
- 🧩 **AI Crew Simulator** - Simulate crew behavior and stress
- 📡 **Multi-Mission Mode** - Connect habitats into colony network
- 🎮 **VR/AR Support** - Immersive habitat walkthrough
- 🌐 **Multiplayer Collaboration** - Real-time team design
- 📈 **Advanced Analytics** - Machine learning predictions
- 🔊 **Voice Commands** - AI voice assistant integration

---

<div align="center">

## 🚀 HABINETICS

**Advancing Human Space Exploration Through AI-Powered Design**

**NASA Space Apps Challenge 2025**

Made with ❤️ for humanity's future in space

[🌟 Star this repo](https://github.com/yourusername/habinetics) | [🐛 Report Bug](https://github.com/yourusername/habinetics/issues) | [✨ Request Feature](https://github.com/yourusername/habinetics/issues)

</div>
