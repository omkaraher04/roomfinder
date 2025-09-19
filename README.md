# StudentRooms - Student Accommodation Platform

A comprehensive web application for connecting property owners with students looking for accommodation. Features include verified listings, group chat functionality, and a complete trust & safety system.

## 🚀 Features

### 🏠 Homepage
- Clean, modern design with prominent call-to-action buttons
- Responsive navigation with mobile menu
- Feature highlights and advantages over competitors
- Smooth scrolling and interactive animations

### 👤 Owner Features
- **Authentication System**: Login/Signup with validation
- **Profile Management**: Name, contact details, verification status
- **Room Listings**: Add rooms with detailed information including:
  - Room type (1RK, 1BHK, 2BHK, PG, Hostel)
  - Rent amount and location details  
  - Target audience (Students, Bachelors, Family)
  - Available seats and amenities
  - Photo uploads (placeholder implementation)
- **Verification System**: 
  - Phone/Email OTP verification
  - Document upload (ID proof, utility bills)
  - Admin approval process
- **Dashboard**: Manage listings and view join requests
- **Join Request Management**: Approve/reject student applications

### 🎓 Student Features
- **Authentication System**: Login/Signup with profile creation
- **Advanced Search**: Filter by location, room type, price range, gender preference
- **Quick Filters**: Verified only, immediate availability, student-specific
- **Room Browsing**: View detailed room information with owner details
- **Favorites System**: Save and manage favorite listings
- **Join Requests**: Apply to join room groups with optional messages

### 💬 Group Chat System
- Automatic group creation for each room listing
- Owner serves as group admin
- Students can join after approval
- Real-time chat functionality with message history
- Media sharing capability (placeholder)

### 🔒 Trust & Safety Features
- **Owner Verification**: Multi-step verification process
- **Verified Badges**: Clear indication of verified owners
- **Transparent Information**: Show posting dates, verification status
- **Reporting System**: Flag suspicious listings (placeholder)
- **Fake Detection**: Prevent fraudulent listings through verification

## 🛠️ Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: localStorage (prototype implementation)
- **Icons**: Font Awesome 6.0
- **Design**: Responsive CSS Grid and Flexbox
- **Animations**: CSS transitions and keyframes

## 📁 Project Structure

```
project/
├── index.html          # Homepage
├── owner.html          # Owner dashboard and authentication
├── student.html        # Student dashboard and search
├── css/
│   └── styles.css      # Main stylesheet with responsive design
└── js/
    ├── main.js         # Core functionality and utilities
    ├── owner.js        # Owner-specific functionality
    └── student.js      # Student-specific functionality
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Navigate** using the Owner or Rental buttons
4. **Create accounts** to test the full functionality

## 📱 Usage Guide

### For Property Owners:
1. Click **"Owner"** on homepage
2. **Sign up** with your details
3. **Complete verification** (phone + documents)
4. **Add room listings** with photos and details
5. **Manage join requests** from students
6. **Chat with approved tenants**

### For Students:
1. Click **"Rental"** on homepage  
2. **Create your profile** with preferences
3. **Search rooms** using filters
4. **Save favorites** and view details
5. **Request to join** room groups
6. **Chat with owners** after approval

## 💾 Data Storage

The application uses **localStorage** for data persistence:
- `users`: User accounts (owners and students)
- `rooms`: Room listings and details
- `favorites`: Student favorite rooms
- `joinRequests`: Student join applications
- `chatMessages`: Group chat message history
- `currentUser`: Active session data

## 🎨 Design Features

- **Modern UI/UX**: Clean design with intuitive navigation
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects and smooth transitions
- **Color Scheme**: Blue primary with green/red accents
- **Typography**: Segoe UI font family for readability
- **Icons**: Font Awesome for consistent iconography

## 🔮 Future Enhancements

- **Backend Integration**: Firebase or Node.js for real-time data
- **Real-time Chat**: WebSocket implementation
- **Payment Integration**: Rent payment processing
- **Advanced Search**: Map integration and proximity search
- **Mobile App**: React Native or Flutter implementation
- **AI Features**: Smart matching and recommendations
- **Analytics Dashboard**: Usage statistics and insights

## 💰 Monetization Strategy

- **Freemium Model**: Basic features free, premium subscriptions
- **Featured Listings**: Paid promotion for room listings
- **Service Fees**: Small percentage on successful connections
- **Verification Fees**: Paid fast-track verification
- **Partnerships**: Revenue sharing with related services

## 🛡️ Security Features

- **Input Validation**: Client-side validation for all forms
- **Data Sanitization**: Protection against XSS attacks
- **Session Management**: Secure user session handling
- **Verification System**: Multi-step owner verification
- **Reporting Mechanism**: User-generated content moderation

## 📞 Support

For technical support or feature requests, please contact:
- **Email**: support@studentrooms.com
- **Phone**: +1 (234) 567-890

## 📄 License

This project is created for educational and demonstration purposes. All rights reserved.

---

**StudentRooms** - Making student accommodation search safe, easy, and transparent! 🏠✨