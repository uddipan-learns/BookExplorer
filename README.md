- **Name:** Uddipan Dey
- **Registration No:** 25045008
- **Course:** Full Stack Development (MAI-OL-423-1)
- **Program:** M.Sc AIML Online - Semester I
- **Assignment:** CIA-2 – November 2025

# Book Explorer Application

A React-based web application that allows users to search and explore books by category using the Open Library API.

## Technologies Used

- React + Vite
- TailwindCSS v3
- Axios
- Open Library API

## Features

- Search books by category
- Display book cover, title, author, and publication year
- Responsive grid layout
- Loading and error states
- Clear button to reset search

## Screenshots

### Initial Page
![Initial Page](preview/initial_page.png)

### Search Results
![Search Results](preview/search_results.png)

### Error Handling
![Error Handling](preview/error_handling.png)

## How to Run

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173/` in your browser.

## Components

- **App.jsx** - Main component with state management and API calls
- **SearchForm.jsx** - Search input with clear functionality
- **BookList.jsx** - Grid layout for displaying books
- **BookCard.jsx** - Individual book card display
