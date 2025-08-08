# 🛍 Product Dashboard

A modern, responsive product management dashboard built with **React** and **Tailwind CSS**.  
Features include product listing with search, sorting, pagination, lazy loading, a stats overview section, and a cart sidebar.

---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/product-dashboard.git
cd product-dashboard
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Tailwind CSS Setup (for Create React App + Tailwind v3)
Already configured — but in case you need to redo:
```bash
npm install tailwindcss@3.4.1 postcss autoprefixer
npx tailwindcss init -p
```

### 4️⃣ Start the Development Server
```bash
npm start
```

The app will be available at **http://localhost:3000**

---

## ✨ Features Overview

### 📊 Dashboard Layout
- **Sidebar Navigation** — Persistent sidebar with navigation links and gradients
- **Header Bar** — Search bar and cart button with live cart item count

### 📈 Stats Cards
- Displays revenue, product count, and customer count
- Gradient background and icon for each card

### 🛒 Product Table
- Displays products with:
  - Search filter
  - Sorting
  - Pagination
  - Lazy loading (loads more items in batches)
  - Add to cart button

### 🛍 Cart Sidebar
- Slide-out cart from right side
- Update product quantities
- Remove products from cart
- Shows total number of items in cart

---

## ⚡ Optimisations

1. **Lazy Loading Products**
   - Initial load fetches only the first batch of products (mock data)
   - "Load More" button fetches more items in small batches to reduce render cost

2. **Client-Side Filtering**
   - Search and category filters applied without reloading data

3. **Custom Hooks**
   - `useProducts` for product data & lazy loading
   - `useCart` for cart management
   - Keeps components clean & reusable

4. **Minimal Re-Renders**
   - State managed in hooks and passed down as props to avoid unnecessary re-rendering

---

## ⏱ Time Tracking Per Feature

| Feature                | Time Spent |
|------------------------|------------|
| Project setup (CRA + Tailwind v3) | 20 min |
| Sidebar & Header layout | 25 min |
| Stats cards UI          | 15 min |
| Product table with search/filter | 45 min |
| Pagination integration  | 20 min |
| Lazy loading logic      | 20 min |
| Cart sidebar UI + logic | 40 min |
| Styling adjustments     | 30 min |
| Testing & bug fixes     | 30 min |
| **Total Time**          | ~4 hours  |

---

## 🛠 Challenges & Solutions

### 1. **Tailwind v4 + CRA PostCSS Loader Error**
- **Challenge:** Tailwind v4 requires the `@tailwindcss/postcss` plugin, which is incompatible with CRA’s locked PostCSS version.
- **Solution:** Downgraded to **Tailwind v3.4.1** which works seamlessly with CRA without extra config changes.

### 2. **Lazy Loading**
- **Challenge:** Rendering all 1000+ mock products at once caused slow performance.
- **Solution:** Implemented batching in `useProducts` hook so only a small subset loads at first, then more items are appended.

### 3. **Cart Quantity Updates**
- **Challenge:** Needed to avoid duplicate cart entries for the same product.
- **Solution:** Used `.find()` and `.map()` to update existing items instead of adding new ones.

### 4. **Responsive Layout**
- **Challenge:** Sidebar + content needed to adjust on smaller screens.
- **Solution:** Used Tailwind responsive classes (`md:`, `lg:`) to make layout adapt.

---

## 📌 Future Improvements
- Connect to a real backend API for product data
- Implement authentication & user roles
- Add category filters and sorting dropdowns
- Enhance cart with checkout functionality

---
