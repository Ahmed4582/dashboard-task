# 🎯 Mini Dashboard System

A comprehensive, modern dashboard application built with React, TypeScript, and Redux Toolkit. This project demonstrates a complete CRUD application with authentication, state management, and a beautiful UI.

## ✨ Features

### 🔐 Authentication
- **Mock Login System** with localStorage persistence
- **JWT-style authentication** simulation
- **Protected routes** and session management
- **Demo credentials**: `admin` / `password`

### 📊 Data Management
- **CRUD Operations** for posts (Create, Read, Update, Delete)
- **JSONPlaceholder API** integration for real data
- **Pagination** with navigation controls
- **Real-time search** across title and content
- **Loading states** and error handling

### 🎨 User Interface
- **Responsive Design** with mobile-first approach
- **Modern UI Components** built with Tailwind CSS
- **Sidebar Navigation** with collapsible mobile menu
- **Modal Forms** for creating/editing posts
- **Data Tables** with sorting and actions
- **Toast Notifications** for user feedback

### 🏗️ Architecture
- **Redux Toolkit** for state management
- **TypeScript** for type safety
- **Component-based** architecture
- **Custom Hooks** for Redux integration
- **Async Thunks** for API calls

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd dashboard-task
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

3. **Open your browser:**
Navigate to `http://localhost:5173`

4. **Login with demo credentials:**
- Username: `admin`
- Password: `password`

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling framework

### State Management
- **Redux Toolkit** - Predictable state container
- **React Redux** - React bindings for Redux

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Basic UI components (Button, Modal, Table, etc.)
│   ├── layout/          # Layout components (Sidebar, Header, DashboardLayout)
│   ├── auth/            # Authentication components
│   └── posts/           # Posts-specific components
├── store/               # Redux store configuration
│   ├── slices/          # Redux slices (auth, posts, notifications)
│   ├── hooks.ts         # Typed Redux hooks
│   └── index.ts         # Store configuration
├── App.tsx              # Main application component
└── main.tsx             # Application entry point
```

## 🎯 Key Components

### Authentication System
- **LoginForm**: Handles user authentication with validation
- **Auth Slice**: Manages authentication state and localStorage
- **Protected Routes**: Redirects unauthenticated users

### Posts Management
- **PostsPage**: Main dashboard page with search and filters
- **PostsTable**: Data table with pagination and actions
- **PostForm**: Modal form for creating/editing posts
- **Posts Slice**: Manages posts state and API calls

### UI Components
- **Button**: Customizable button with loading states
- **Modal**: Accessible modal with keyboard navigation
- **Table**: Responsive data table with loading states
- **Input/Textarea**: Form inputs with validation styling
- **NotificationSystem**: Toast notifications with auto-dismiss

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🌟 Features in Detail

### State Management
- **Centralized State**: All application state managed through Redux
- **Async Actions**: API calls handled with Redux Toolkit's createAsyncThunk
- **Type Safety**: Full TypeScript support with typed selectors and actions

### API Integration
- **JSONPlaceholder**: Free REST API for testing
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Visual feedback during API operations

### Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Collapsible Sidebar**: Mobile-friendly navigation
- **Touch-Friendly**: Large touch targets and gestures

### User Experience
- **Real-time Search**: Instant filtering of posts
- **Pagination**: Efficient data loading
- **Form Validation**: Client-side validation with error messages
- **Notifications**: Success/error feedback for all actions

## 🎨 Customization

### Styling
The application uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in individual component files
- Global styles in `src/index.css`

### Adding New Features
1. Create new Redux slices in `src/store/slices/`
2. Add new components in `src/components/`
3. Update the sidebar navigation in `src/components/layout/Sidebar.tsx`
4. Add new routes in `src/App.tsx`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy!

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

**Built with ❤️ using React, TypeScript, and Redux Toolkit**
