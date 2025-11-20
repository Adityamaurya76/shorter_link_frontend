# TinyLink Frontend

A modern React.js frontend for the TinyLink URL shortener service.

## Features

- ✨ Create short links with optional custom codes
- 📋 Copy short URLs to clipboard
- 🔍 Search links by code or target URL
- 📊 View link statistics (clicks, creation date, last clicked)
- 🗑️ Delete links
- 🎨 Modern, responsive UI

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```bash
cp .env.example .env
```

Edit `.env` to set your backend API URL (default: `http://localhost:5000`).

### Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Environment Variables

- `VITE_API_URL`: Backend API base URL (required, default in .env.example: `http://localhost:5000`)

## Project Structure

```
src/
├── components/       # React components
│   ├── LinkForm.jsx  # Form for creating links
│   ├── LinkList.jsx  # List of all links
│   └── LinkItem.jsx  # Individual link item
├── services/         # API services
│   └── api.js        # API client and functions
├── App.jsx           # Main app component
├── App.css           # App styles
├── index.css         # Global styles
└── main.jsx          # Entry point
```

## Technologies Used

- React 19
- Vite
- Axios
- CSS3

## Backend Integration

The frontend communicates with the backend API at the following endpoints:

- `POST /api/links` - Create a new short link
- `GET /api/links?search=...` - Get all links (with optional search)
- `GET /api/links/:code` - Get a specific link
- `DELETE /api/links/:code` - Delete a link

Make sure your backend is running and accessible at the configured API URL.
