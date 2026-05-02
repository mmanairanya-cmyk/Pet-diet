# Pawlytics - Luxury Pet Nutrition Calculator

A premium pet nutrition planning tool built with React, Vite, Tailwind CSS, and Framer Motion. Features a multi-step concierge-style interface for calculating pet nutrition requirements and monthly costs.

## 🚀 Features

- **Multi-step Form**: Progressive disclosure design (4 steps)
- **Pet Selection**: 7 pet types with species-specific nutrition plans
- **Smart Calculations**: Calorie-based portion sizes based on food type
- **Cost Analysis**: Monthly budget estimation in AED (Dubai pricing)
- **Responsive Design**: Optimized for mobile and desktop
- **Smooth Animations**: Framer Motion transitions between steps
- **Vet Warnings**: Safety disclaimers for medical conditions

## 📋 Prerequisites

- Node.js 16+ 
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/mmanairanya-cmyk/Pet-diet.git
cd Pet-diet
```

2. Install dependencies:
```bash
npm install
```

## 💻 Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3001`

## 🏗️ Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
Pet-diet/
├── src/
│   ├── App.jsx              # Main Pawlytics component
│   ├── main.jsx             # React DOM entry point
│   └── index.css            # Global styles & Tailwind imports
├── index.html               # HTML entry point
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS configuration
└── README.md                # This file
```

## 🎨 Technology Stack

- **React** 18.3+ - UI library
- **Vite** 5.0+ - Build tool
- **Tailwind CSS** 3.4+ - Utility-first CSS
- **Framer Motion** 11.0+ - Animation library
- **Lucide React** 0.408+ - Icon library

## 📱 Features Breakdown

### Pet Selection
- 7 pet types: Cat, Dog, Rabbit, Guinea Pig, Bird, Reptile, Fish
- Dynamic condition selection based on pet type
- Weight-based calorie calculations

### Nutrition Goals
- **Balanced Weight Care**: Safe, gradual weight loss (40 kcal/kg)
- **Daily Wellness**: Healthy maintenance (50 kcal/kg)
- **Healthy Weight Gain**: For underweight pets (60 kcal/kg)
- **Medical Support**: Vet-guided nutrition (50 kcal/kg)

### Food Types & Conversions
- **Wet Food**: 0.85 kcal/g
- **Dry Food**: 3.6 kcal/g
- **Mixed**: 1.7 kcal/g

### Cost Analysis
- Daily cost calculation based on food price and consumption
- Monthly budget classification: Essential, Balanced, Premium
- AED pricing (Dubai standard)

## 🔄 Calculation Flow

1. User enters pet weight (kg)
2. App selects calorie multiplier based on goal
3. Daily calories = weight × goal_kcal
4. Daily grams = calories ÷ food_type_kcal
5. Meals calculated based on goal type
6. Per-meal portion = daily grams ÷ meals
7. Monthly cost = daily consumption × food_price × 30

## ⚠️ Disclaimer

This app provides guidance only. Medical conditions, sudden weight loss, urinary problems, loss of appetite, vomiting, or severe weakness require veterinary consultation.

## 📝 License

MIT

## 👤 Author

Created by mmanairanya-cmyk

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.