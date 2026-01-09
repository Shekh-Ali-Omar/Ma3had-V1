# Real-Time Notification Bell System

## Overview
A complete real-time notification system with Socket.io integration, featuring a notification bell in the navbar with unread count badge, dropdown preview, and sound notifications.

## Features Implemented

### ✅ Frontend Components

1. **NotificationContext** (`front-end/src/context/NotificationContext.jsx`)
   - Global state management for notifications
   - Real-time Socket.io integration
   - Sound notification with mute option
   - CRUD operations for notifications

2. **NotificationBell** (`front-end/src/components/NotificationBell.jsx`)
   - Bell icon with unread count badge (gold theme color)
   - Dropdown preview showing last 5 notifications
   - Relative time display (Arabic)
   - Priority-based styling
   - Sound toggle button
   - Smooth animations and hover effects

3. **Socket Service** (`front-end/src/services/socket.js`)
   - Singleton Socket.io client connection
   - Automatic reconnection
   - Token-based authentication

### ✅ Backend Integration

1. **Socket.io Server** (`back-end/server.js`)
   - HTTP server with Socket.io
   - JWT authentication middleware for Socket.io
   - User-specific rooms for targeted notifications
   - Connection/disconnection logging

2. **Notification Controller** (`back-end/controllers/notificationController.js`)
   - Emits Socket.io events after creating notifications
   - Sends notifications to user-specific rooms
   - Real-time delivery to all recipients

## Installation

### Dependencies
```bash
# Frontend
cd front-end
npm install socket.io-client

# Backend
cd back-end
npm install socket.io
```

## Usage

### Frontend Integration

The notification system is automatically integrated into the Navbar. The `NotificationProvider` wraps the entire app in `App.jsx`.

**Key Features:**
- Bell icon appears in navbar for authenticated users
- Badge shows unread count (gold color, max "9+")
- Click bell to navigate to notifications page
- Hover to see dropdown preview
- Sound plays on new notifications (can be muted)

### Backend Socket.io Events

When a notification is created via `POST /api/notifications`, the backend automatically:
1. Saves notifications to database
2. Emits `new-notification` event to each recipient's room
3. Frontend receives event and updates UI in real-time

**Event Structure:**
```javascript
{
  _id: String,
  title: String,
  message: String,
  type: String,
  priority: String,
  link: String,
  isRead: Boolean,
  createdAt: Date,
  sentBy: ObjectId
}
```

## Configuration

### Environment Variables

**Backend** (`.env`):
```env
FRONTEND_URL=http://localhost:3000  # Optional, defaults to localhost:3000
```

**Frontend** (`.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### Socket.io Rooms

Each user automatically joins a personal room: `user:{userId}`

This allows targeted notifications to specific users.

## User Interactions

1. **Click Bell Icon**
   - Navigates to notifications page
   - Marks all notifications as read
   - Resets unread count

2. **Hover Bell Icon**
   - Shows dropdown with last 5 notifications
   - Displays relative time (Arabic)
   - Highlights unread notifications
   - Shows priority colors

3. **Sound Toggle**
   - Toggle button in dropdown header
   - Preference saved in localStorage
   - Sound only plays for new real-time notifications (not on page load)

## Styling

- **Badge Color**: Uses `secondary` (gold) from Tailwind config
- **Animations**: Smooth pulse on new notifications
- **Hover Effects**: Subtle glow and scale transitions
- **Priority Colors**:
  - Urgent: Red border
  - High: Orange border
  - Medium: Gold border
  - Low: Gray border

## Technical Details

### State Management
- Uses React Context API
- Notifications stored in memory
- Unread count calculated from `isRead === false`
- State cleared on logout

### Real-Time Updates
- Socket.io connection established on login
- Disconnected on logout
- Automatic reconnection on connection loss
- Events received in real-time without page refresh

### Sound System
- Uses Web Audio API for soft notification tone
- 800Hz sine wave, 0.15s duration
- Fade in/out for smooth sound
- Respects mute preference from localStorage

## Files Created/Modified

### Created:
- `front-end/src/context/NotificationContext.jsx`
- `front-end/src/components/NotificationBell.jsx`
- `front-end/src/services/socket.js`

### Modified:
- `front-end/src/App.jsx` - Added NotificationProvider
- `front-end/src/components/Navbar.jsx` - Added NotificationBell
- `back-end/server.js` - Added Socket.io server
- `back-end/controllers/notificationController.js` - Added Socket.io emits

## Testing

1. **Start Backend:**
   ```bash
   cd back-end
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd front-end
   npm run dev
   ```

3. **Test Notifications:**
   - Login as admin
   - Send notification from `/admin/send-notification`
   - Notification should appear in real-time on recipient's bell
   - Badge count should update instantly
   - Sound should play (if not muted)

## Notes

- Socket.io connection requires valid JWT token
- Notifications are delivered to user-specific rooms
- Sound only plays for new real-time notifications (not on initial page load)
- All notifications are persisted in MongoDB
- Unread count is calculated from database on initial load

