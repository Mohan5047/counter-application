# React Counter Application

A modern, interactive Counter application built with **React Functional Components** and the **`useState` Hook**.

## 🚀 Features

- **Functional Components & React Hooks**: Utilizes `useState` for state management.
- **Counter Operations**:
  - **Increment (`+`)**: Increases the counter value by the configured step.
  - **Decrement (`-`)**: Decreases the counter value by the configured step.
  - **Reset (`0`)**: Resets the counter back to zero.
- **Custom Step Size**: Easily switch step sizes (`1`, `5`, `10`, `25`, `100`).
- **Keyboard Shortcuts**:
  - `↑` or `+` : Increment
  - `↓` or `-` : Decrement
  - `R` : Reset
- **Modern UI & Animations**: Glassmorphic design with dynamic status indicators (Positive, Negative, Zero) and value pop animations.

---

## 🛠️ Tech Stack

- **React 19**
- **Vite 6**
- **Lucide Icons**
- **Modern CSS (Custom Properties & Glassmorphism)**

---

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 GitHub Pages Deployment

### Option A: Automatic via GitHub Actions (Recommended)
This repo includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
1. Go to your repository on GitHub: **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. Push your code to the `main` or `master` branch. The workflow will automatically build and publish your site!

### Option B: Deploy via `gh-pages` CLI
```bash
npm run deploy
```

---

## 📖 Code Overview: How `useState` Works

```jsx
import React, { useState } from 'react';

export default function Counter() {
  // Declare the count state variable and setter
  const [count, setCount] = useState(0);

  // Increment handler
  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  // Decrement handler
  const handleDecrement = () => {
    setCount(prev => prev - 1);
  };

  // Reset handler
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={handleDecrement}>Decrease</button>
      <button onClick={handleIncrement}>Increase</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
```
