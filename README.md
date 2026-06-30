# User Management CRUD Application

A complete React TypeScript application for managing users with full CRUD operations (Create, Read, Update, Delete). The app fetches data from the JSONPlaceholder API and provides a beautiful, responsive UI for user management.

## Features

✨ **Core Features:**
- **Fetch Users**: Display all users from JSONPlaceholder API in a table format
- **Create User**: Add new users via a form with validation
- **Edit User**: Update existing user information with pre-filled forms
- **Delete User**: Remove users with confirmation dialogs
- **View User**: Display detailed user information on a dedicated page

🎨 **UI/UX Features:**
- Responsive design (mobile, tablet, desktop)
- Beautiful gradient background with purple theme
- Loading spinners during API requests
- Error handling with user-friendly messages
- Smooth navigation between pages
- Form validation with HTML5 constraints
- Accessible interface with semantic HTML

🛠️ **Technical Stack:**
- React 19 with TypeScript
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls
- CSS3 with flexbox and grid layouts

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

### `npm start`
Runs the app in development mode with hot reload.

### `npm run build`
Creates a production build in the `build` folder.

### `npm test`
Launches the test runner.

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx       # Top navigation bar
│   ├── UserList.tsx         # Users table with actions
│   ├── UserForm.tsx         # Create/Edit user form
│   └── UserDetail.tsx       # Detailed user view
├── redux/
│   ├── store.ts             # Redux store configuration
│   └── slices/
│       └── userSlice.ts     # User state and thunks
├── App.js                   # Main app with routing
├── index.js                 # React entry point
└── index.css                # Global styles
```

## How to Use

1. **View All Users**: Landing page shows all 10 users from the API in a table
2. **Create User**: Click "Add User" → fill the form → submit
3. **View Details**: Click "View" on any user row to see full details
4. **Edit User**: Click "Edit" on a user to modify their information
5. **Delete User**: Click "Delete" and confirm to remove a user

## API Integration

The app uses the **JSONPlaceholder API** for all operations:
- `GET /users` - Fetch all users
- `GET /users/:id` - Fetch single user
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

Note: JSONPlaceholder simulates API responses; actual data is not persisted.

## Responsive Design

The app is fully responsive and works great on:
- ✅ Desktop (1920px and above)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

## Comments in Code

The code includes detailed comments throughout to explain:
- Redux thunk operations
- Component functionality
- Styling approaches
- Event handlers

## Error Handling

- Network errors display user-friendly messages
- Form validation prevents invalid submissions
- Loading states during API requests
- Confirmation dialogs before deletion

## Performance

- Lazy loading components
- Optimized re-renders with Redux
- Efficient state updates
- Minimal CSS (5KB after gzip)
- Fast API response handling

## License

This project is open source and available for educational purposes.
