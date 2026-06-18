# Project 4 - React Photo Gallery

A polished React project built during a React learning journey. This app displays images from the Picsum API with pagination, lazy-loaded cards, and a clean responsive UI.

## Features

- Fetches images from the Picsum API using `axios`
- Displays a responsive photo gallery grid
- Supports next/previous pagination
- Uses native image lazy loading (`loading="lazy"`)
- Hides the gallery scrollbar while keeping scrolling functional
- Includes hover effects, cards with shadows, and a polished UI
- Uses React state and `useEffect` for data fetching and page state

## Built With

- React
- Vite
- Tailwind CSS
- Axios
- Picsum Photos API

## What I Learned

- How to fetch and display paginated API data in React
- How to manage component state with `useState`
- How to trigger API calls with `useEffect` when page state changes
- How to build reusable components (`Card`, `PageButtons`)
- How to use Tailwind CSS for responsive layouts and hover interactions
- How to hide a scrollbar while preserving scroll behavior
- How to use native lazy-loading for better performance

## Folder Structure

- `src/App.jsx` - main application and layout
- `src/components/Card.jsx` - photo card component
- `src/components/PageButtons.jsx` - pagination controls
- `src/index.css` - Tailwind import and global styles

## Screenshot

![Project 4 Screenshot](screenshots/gallery-app-ss.png)

## Getting Started

1. Install dependencies
   ```bash
   npm install
   ```
2. Start the development server
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal.

## Notes

- Tailwind utility classes are used for layout and styling.
- If you want to store screenshots, create a `screenshots/` folder at the project root and add the image there.
- Use the screenshot path in your README once added.
