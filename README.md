# 🍽️ Restaurant App

A React.js restaurant listing application with filtering, detail view, and reviews — built to match a provided UI mockup.

---

## 🚀 Tech Stack

| Technology | Version |
|---|---|
| Node.js | >= 18.x |
| React | 18.2.0 |
| React Router DOM | 6.22.0 |
| react-scripts (CRA) | 5.0.1 |

---

## 📦 Getting Started

### Prerequisites

Make sure you have **Node.js >= 18** installed.  
Check with:
```bash
node -v
npm -v
```

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/restaurant-app.git
cd restaurant-app

# Install dependencies (npm)
npm install

# OR using yarn
yarn install
```

### Running the App

```bash
# Using npm
npm start

# Using yarn
yarn start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
# or
yarn build
```

---

## 🔑 Login / Authentication

This app does **not** require authentication. It is fully public and accessible without login.

---

## 📡 API / Data Source

This project uses **local mock data** (no external API key required).

Restaurant data is stored in:
```
src/data/restaurants.js
```

The data includes:
- 12 sample restaurants with realistic names, cuisines, prices, ratings, open/closed status
- Restaurant images via **Unsplash** (free, no key needed)
- User review avatars via **pravatar.cc** (free, no key needed)

### Why mock data?

Most real restaurant APIs (Yelp Fusion, Google Places) require API keys and have CORS restrictions that prevent direct browser usage. The mock data is structured identically to the Yelp Fusion API response shape so it can be swapped out easily.

### Switching to a real API (optional)

If you want to connect to a real API, you can replace the `getSampleRestaurants` logic in `src/hooks/useRestaurants.js`. Recommended free options:

| API | Notes |
|---|---|
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | Free fake REST API, no key needed |
| [MockAPI.io](https://mockapi.io/) | Create custom mock endpoints |
| [The Meal DB](https://www.themealdb.com/api.php) | Free food/recipe API |

---

## 📁 Project Structure

```
restaurant-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dropdown.jsx        # Custom dropdown with selected state
│   │   ├── Dropdown.css
│   │   ├── FilterBar.jsx       # Filter: Open Now, Price, Category
│   │   ├── FilterBar.css
│   │   ├── RestaurantCard.jsx  # Card with image, rating, status, CTA
│   │   ├── RestaurantCard.css
│   │   ├── StarRating.jsx      # SVG star rating (full + half stars)
│   ├── data/
│   │   └── restaurants.js      # Mock restaurant + review data
│   ├── hooks/
│   │   └── useRestaurants.js   # Filter + pagination logic
│   ├── pages/
│   │   ├── Home.jsx            # Main listing page
│   │   ├── Home.css
│   │   ├── Detail.jsx          # Restaurant detail + reviews
│   │   └── Detail.css
│   ├── styles/
│   │   └── global.css          # Global reset + CSS variables
│   ├── App.jsx                 # Router setup
│   └── index.js                # React entry point
├── package.json
└── README.md
```

---

## ✨ Features

### Main Page (`/`)
- **Open Now** — client-side filter (checkbox)
- **Price** — client-side filter (`$`, `$$`, `$$$`, `$$$$`) with custom dropdown
- **Categories** — server-side search filter (simulated) with custom dropdown
- **CLEAR ALL** — resets all active filters
- **Restaurant Grid** — 2-column responsive grid
- **Load More** — pagination (8 items per page)

### Each Restaurant Card shows:
- Restaurant photo (first from `photos` array)
- Restaurant name
- Star rating (with half-star support)
- Cuisine / Category (first from `categories`)
- Price range
- Open / Closed status with colored indicator
- **LEARN MORE** button → navigates to Detail View

### Detail Page (`/restaurant/:id`)
- Hero image
- Restaurant name & star rating
- Cuisine, price, open/closed status
- Address and phone number
- Reviews section with:
  - User avatar image
  - User name
  - Star rating
  - Review text

---

## 📸 Screenshots

| Main Page | Detail Page |
|---|---|
| Filter bar with custom dropdowns | Restaurant name, rating, info |
| 2-column restaurant grid | Review cards with avatars |
| Load More pagination | Back navigation |

---

## 🌐 Deployment

You can deploy the production build to:

- **Vercel**: `npx vercel`
- **Netlify**: drag & drop the `build/` folder
- **GitHub Pages**: use `gh-pages` package

---

## 📝 Notes

- Images are loaded from Unsplash CDN (requires internet connection)
- The app is fully responsive (mobile-friendly)
- No environment variables or `.env` file required
- Compatible with Node.js 18+ and npm 9+
