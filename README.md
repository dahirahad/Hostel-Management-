# Hostel Owner Dashboard

A responsive React-based dashboard for hostel owners to manage their properties, students, and bookings. Built with React Router for navigation and styled with Tailwind CSS.

## Features

### 🏠 Rooms Management
- Grid layout displaying all rooms with pricing
- Room status indicators (Available, Occupied, Maintenance)
- Edit and Update buttons with modal placeholders
- Room amenities and capacity information

### 👥 Students Management
- Filter students by status (Active, Total, Non-Active)
- Detailed student information table
- Contact details and room assignments
- Course information and join dates

### 🔔 Notifications
- Scrollable list of notifications
- Mark as read functionality
- Notification type categorization
- Real-time notification counts

### ⭐ Reviews
- Student review display with star ratings
- Review statistics and rating breakdown
- Average rating calculation
- Individual review comments

### 📋 Booking Requests
- Incoming booking request management
- Accept/Reject functionality with status updates
- Request details and student information
- Request statistics dashboard

### 👤 Account Settings
- Profile picture upload with preview
- Personal information form
- Password change functionality
- Form validation and controlled inputs

## Technical Stack

- **React 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and development server

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Main layout wrapper
│   ├── Sidebar.jsx         # Navigation sidebar
│   └── Header.jsx          # Top header component
├── pages/
│   ├── Rooms.jsx           # Rooms management page
│   ├── Students.jsx        # Students management page
│   ├── Notifications.jsx   # Notifications page
│   ├── Reviews.jsx         # Reviews page
│   ├── Requests.jsx        # Booking requests page
│   └── Account.jsx         # Account settings page
├── data/
│   └── mockData.js         # Mock data for all features
├── App.jsx                 # Main app component with routing
├── main.jsx               # React app entry point
└── index.css              # Global styles and Tailwind imports
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or extract the project files
2. Navigate to the project directory:
   ```bash
   cd hostel-owner-dashboard
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Responsive Design
- Mobile-first approach with responsive grid layouts
- Collapsible sidebar for mobile devices
- Touch-friendly interface elements

### Navigation
- React Router for client-side routing
- Active route highlighting
- Breadcrumb navigation

### State Management
- React hooks (useState) for local state management
- Mock data integration
- Form validation and controlled inputs

### UI Components
- Reusable button components with variants
- Card-based layout system
- Modal dialogs for forms
- Status indicators and badges

## Mock Data

The application uses mock data stored in `src/data/mockData.js` including:
- Room information with pricing and amenities
- Student profiles with contact details
- Notification messages with timestamps
- Review ratings and comments
- Booking requests with student details

## Customization

### Styling
- Tailwind CSS classes for consistent styling
- Custom color palette defined in `tailwind.config.js`
- Responsive breakpoints and utilities

### Adding New Features
1. Create new page components in `src/pages/`
2. Add routes in `src/App.jsx`
3. Update navigation in `src/components/Sidebar.jsx`
4. Add mock data in `src/data/mockData.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for demonstration purposes and is available under the MIT License.
