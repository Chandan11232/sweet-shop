# Sweet Shop Frontend

A modern, professional React frontend for the Sweet Shop Management System built with **React**, **Tailwind CSS**, and **Vite**.

## ✨ Features

- **Modern UI/UX**: Clean, minimalistic design with smooth animations
- **Dark Mode**: Full dark mode support with theme toggle
- **Color-Graded Cards**: Beautiful gradient backgrounds for sweet cards
- **Responsive Design**: Works perfectly on all devices
- **Authentication**: Secure login and registration
- **Real-time Search**: Filter sweets by name, category, and price
- **Admin Panel**: Add, edit, delete, and restock sweets (admin only)
- **Purchase System**: Buy sweets with stock validation

## 🎨 Design Highlights

- **Theme System**: Light/Dark mode with localStorage persistence
- **Gradient Cards**: 5 unique color gradients rotating across sweet cards
- **Smooth Animations**: Fade-in and slide-up animations
- **Professional Layout**: Modern navbar, cards, and forms
- **Tailwind CSS**: Utility-first CSS framework for rapid development

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Backend API running on `http://localhost:3000`

### Installation

1. Navigate to the frontend directory:
```bash
cd /Users/chandangarg/.gemini/antigravity/scratch/sweet-shop-frontend
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## 📁 Project Structure

```
sweet-shop-frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with theme toggle
│   │   └── SweetCard.jsx       # Sweet card with gradients
│   ├── pages/
│   │   ├── Login.jsx            # Login page
│   │   ├── Register.jsx         # Registration page
│   │   ├── Home.jsx             # Main sweet listing page
│   │   └── AddSweet.jsx         # Add/Edit sweet page (admin)
│   ├── context/
│   │   ├── ThemeContext.jsx     # Theme management
│   │   └── AuthContext.jsx      # Authentication state
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind styles
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── package.json
```

## 🎨 Color Gradients

The sweet cards use 5 rotating color gradients:

1. **Pink to Rose**: Soft pink gradient
2. **Purple to Indigo**: Royal purple gradient
3. **Amber to Orange**: Warm orange gradient
4. **Emerald to Teal**: Fresh green gradient
5. **Blue to Cyan**: Cool blue gradient

Each gradient adapts beautifully to both light and dark modes.

## 🔐 Authentication

- **Login**: Email and password authentication
- **Register**: Create new user account
- **Protected Routes**: Automatic redirect to login if not authenticated
- **Admin Routes**: Special routes for admin users only
- **JWT Tokens**: Secure token-based authentication

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful icon library

## 📱 Responsive Design

The app is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## 🌙 Dark Mode

- Automatic detection of system preference
- Manual toggle in navbar
- Persistent across sessions (localStorage)
- Smooth transitions between themes

## 🎯 User Features

### Regular Users
- Browse all sweets
- Search and filter sweets
- Purchase sweets (with stock validation)
- View sweet details

### Admin Users
- All user features
- Add new sweets
- Edit existing sweets
- Delete sweets
- Restock sweets

## 🔗 API Integration

The frontend connects to the backend API at `http://localhost:3000/api`

Endpoints used:
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /sweets` - Get all sweets
- `GET /sweets/search` - Search sweets
- `POST /sweets` - Create sweet (admin)
- `PUT /sweets/:id` - Update sweet (admin)
- `DELETE /sweets/:id` - Delete sweet (admin)
- `POST /sweets/:id/purchase` - Purchase sweet
- `POST /sweets/:id/restock` - Restock sweet (admin)

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Adding New Gradients

Add new gradient classes in `src/index.css`:

```css
.sweet-card-gradient-6 {
  @apply bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20;
}
```

## 📝 License

ISC

## 👨‍💻 Author

Built with ❤️ using React and Tailwind CSS

---

**Note**: Make sure the backend API is running before starting the frontend!
