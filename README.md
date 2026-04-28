# Aforro Dashboard - React Implementation

A React-based sales dashboard built to replicate the provided Figma design and demonstrate UI implementation, API integration, and data handling.

---

## 🚀 Project Setup

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

---

## ✨ Features

### UI Implementation

* Dashboard layout based on the provided Figma design
* Sidebar, navbar, KPI cards, charts, and data table
* Responsive layout with consistent spacing and visual hierarchy
* Reusable React functional components

### Charts & Visualization

* Line, bar, and area charts using Recharts
* Sections include:

  * Visitor Insights
  * Total Revenue
  * Customer Satisfaction
  * Target vs Reality
  * Volume vs Service Level

### API Integration & Table

* Data fetched from:
  https://jsonplaceholder.typicode.com/users

* Table features:

  * Search by name or email
  * Sorting by name (A–Z / Z–A)
  * Filter by city
  * Loading and error handling states

---

## 🧠 Technical Decisions

* **React (Vite)**: Chosen for fast development and lightweight setup
* **Tailwind CSS**: Used for rapid UI development and consistent design implementation
* **Recharts**: Used for building customizable chart components
* **State Management**: Managed using React hooks (`useState`, `useEffect`)
* **Component Structure**: Modular and reusable components for scalability

---

## 📦 Tech Stack

* React (Vite)
* Tailwind CSS
* Recharts
* Axios / Fetch API

---

## 📌 Notes

* The UI closely follows the provided Figma design, focusing on layout, spacing, and structure
* Some visual elements (icons, charts, map) are approximations based on available libraries
* No pagination was implemented as it was not required in the assignment

---

## 📎 Submission

This project was built as part of the **React Assignment – Aforro**.
