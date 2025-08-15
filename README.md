# SkillSwap - Skill Exchange Platform 🔄

A modern, responsive platform that enables users to exchange skills with one another for free, fostering collaborative learning and community-driven skill development.

## 🌟 Features

### User Authentication & Profiles
- **User Registration**: Complete signup with skill preferences and expertise areas
- **Profile Management**: Detailed user profiles showcasing skills offered and desired
- **Skill Verification**: Community-driven skill validation system
- **Rating System**: Build trust through peer reviews and ratings

### Skill Discovery & Matching
- **Browse Skills**: Explore available skills offered by community members
- **Smart Matching**: Algorithm-based skill partner suggestions
- **Search & Filter**: Advanced search by skill category, location, and availability
- **Skill Categories**: Organized categories including Technology, Arts, Languages, Business, and more

### Exchange Management
- **Skill Exchange Requests**: Send and receive skill swap proposals
- **Session Scheduling**: Built-in calendar for booking learning sessions
- **Communication Hub**: In-app messaging system for coordination
- **Session Tracking**: Keep track of ongoing and completed exchanges

### Learning Resources
- **Resource Sharing**: Upload and share learning materials
- **Progress Tracking**: Monitor your learning journey and achievements
- **Session Notes**: Take and share session notes with your skill partners
- **Community Feed**: Stay updated with community activities and success stories

### Community Features
- **Discussion Forums**: Topic-based discussions and Q&A
- **Success Stories**: Share and celebrate learning achievements
- **Events Calendar**: Community workshops and group learning sessions
- **Leaderboards**: Recognition for active contributors and learners

### NEW: Skill Verification System
- **Portfolio Upload**: Showcase your work and expertise
- **Peer Reviews**: Community validation of skills
- **Badges & Certifications**: Earn recognition for verified skills
- **Skill Level Assessment**: Self-assessment and peer evaluation tools

## 🛠️ Technologies Used

- **Frontend**: React.js, HTML5, CSS3, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time Communication**: Socket.io for messaging
- **File Storage**: Cloudinary for image and document uploads
- **Email Service**: Nodemailer for notifications
- **API Testing**: Postman for development

## 📁 Project Structure

```
SkillSwap/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Application pages
│   │   ├── hooks/         # Custom React hooks
│   │   ├── context/       # Context API for state management
│   │   ├── utils/         # Utility functions
│   │   ├── services/      # API service calls
│   │   └── assets/        # Images, icons, and static files
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
├── server/                # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/           # Database models
│   ├── middleware/       # Custom middleware
│   ├── routes/           # API routes
│   ├── config/           # Configuration files
│   ├── utils/            # Backend utilities
│   └── package.json      # Backend dependencies
├── docs/                 # Documentation
├── tests/                # Test files
└── README.md             # Project documentation
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: Version 16.0 or higher
- **npm**: Version 7.0 or higher (or yarn)
- **MongoDB**: Local installation or MongoDB Atlas account
- **Git**: For version control

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Harshitsrivastava7/SkillSwap.git
   cd SkillSwap
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Configuration**
   
   Create `.env` file in the server directory:
   ```bash
   cd ../server
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/skillswap
   JWT_SECRET=your-jwt-secret-key
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

5. **Database Setup**
   ```bash
   # Start MongoDB service (if running locally)
   mongod
   
   # Or use MongoDB Atlas connection string in .env
   ```

6. **Start the Development Servers**
   
   **Backend Server:**
   ```bash
   cd server
   npm run dev
   ```
   
   **Frontend Server:**
   ```bash
   cd client
   npm start
   ```

7. **Access the Application**
   
   Open your browser and navigate to:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

## 🎨 Design Features

### Responsive Design
- Mobile-first approach with breakpoints for all devices
- Flexible grid layouts that adapt to screen sizes
- Touch-friendly interface for mobile users
- Progressive Web App (PWA) features

### User Experience
- Intuitive navigation with breadcrumb trails
- Loading states and skeleton screens
- Success/error notifications with toast messages
- Dark mode support for better user experience

### Accessibility Features
- WCAG 2.1 compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode availability
- Alt text for all images

## 🔧 Customization

### Adding New Skill Categories

1. **Update the categories array in `server/config/skillCategories.js`:**
   ```javascript
   const skillCategories = [
     {
       id: 'technology',
       name: 'Technology',
       subcategories: ['Web Development', 'Mobile Apps', 'Data Science']
     },
     // Add new categories here
   ];
   ```

2. **Update the frontend categories in `client/src/utils/categories.js`**

### Modifying Color Scheme

Update the Tailwind configuration in `client/tailwind.config.js`:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#3b82f6',
          600: '#2563eb',
        }
      }
    }
  }
}
```

### Adding New API Endpoints

1. **Create controller in `server/controllers/`**
2. **Define routes in `server/routes/`**
3. **Add middleware if needed**
4. **Update frontend services**

## 📱 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+
- **Mobile Safari**: iOS 14+
- **Chrome Mobile**: Android 90+

## 🎯 Key Functionalities

### User Management
- `registerUser()`: User registration with email verification
- `loginUser()`: Authentication with JWT tokens
- `updateProfile()`: Profile management and skill updates
- `resetPassword()`: Password recovery system

### Skill Matching
- `findSkillMatches()`: Algorithm-based partner matching
- `sendExchangeRequest()`: Initiate skill exchange proposals
- `acceptRequest()`: Accept incoming exchange requests
- `scheduleSession()`: Calendar integration for session booking

### Communication
- `sendMessage()`: Real-time messaging between users
- `createChatRoom()`: Group discussions for skill topics
- `sendNotification()`: Push notifications for important updates

### Rating & Reviews
- `submitReview()`: Rate and review skill exchange experiences
- `calculateRating()`: Average rating calculation
- `displayFeedback()`: Show community feedback

## 🌐 Deployment

### Local Development
```bash
# Start both servers concurrently
npm run dev

# Or start them separately
npm run server  # Backend only
npm run client  # Frontend only
```

### Production Deployment

**Using Docker:**
```bash
# Build and run with Docker Compose
docker-compose up --build
```

**Manual Deployment:**
```bash
# Build frontend
cd client && npm run build

# Start production server
cd ../server && npm start
```

**Environment Variables for Production:**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillswap
JWT_SECRET=super-secure-jwt-secret
```

## 🔒 Security Considerations

- **Authentication**: JWT token-based authentication with refresh tokens
- **Data Validation**: Input sanitization using Joi validation
- **Rate Limiting**: API rate limiting to prevent abuse
- **CORS**: Configured Cross-Origin Resource Sharing
- **Helmet**: Security headers with Helmet.js
- **HTTPS**: SSL certificate for production deployment

## 📈 Performance Features

- **Code Splitting**: React lazy loading for optimal bundle size
- **Image Optimization**: Cloudinary integration for responsive images
- **Caching**: Redis caching for frequently accessed data
- **Database Indexing**: Optimized MongoDB queries
- **CDN Integration**: Static asset delivery optimization

## 🧪 Testing

### Running Tests
```bash
# Backend tests
cd server && npm test

# Frontend tests
cd client && npm test

# E2E tests
npm run test:e2e
```

### Test Coverage
- **Unit Tests**: Jest for component and function testing
- **Integration Tests**: API endpoint testing with Supertest
- **E2E Tests**: Cypress for full user journey testing

## 🚀 Future Enhancements

- [ ] **Video Call Integration**: Built-in video calling for remote sessions
- [ ] **Mobile Application**: React Native app for iOS and Android
- [ ] **AI-Powered Matching**: Machine learning for better skill matching
- [ ] **Gamification**: Points, badges, and achievement system
- [ ] **Multi-language Support**: Internationalization (i18n) implementation
- [ ] **Payment Integration**: Premium features and tip system
- [ ] **Analytics Dashboard**: User behavior and platform insights
- [ ] **API Integration**: Connect with LinkedIn, GitHub, and other platforms

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Getting Started
1. **Fork the repository**
2. **Clone your fork locally**
3. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
4. **Make your changes**
5. **Run tests**
   ```bash
   npm test
   ```
6. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
7. **Push to your branch**
   ```bash
   git push origin feature/amazing-feature
   ```
8. **Open a Pull Request**

### Contribution Guidelines
- Follow the existing code style and conventions
- Write comprehensive tests for new features
- Update documentation for any API changes
- Use meaningful commit messages
- Be respectful in discussions and reviews

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Harshit Srivastava**
- GitHub: [@Harshitsrivastava7](https://github.com/Harshitsrivastava7)
- LinkedIn: [Connect with me](https://linkedin.com/in/harshitsrivastava7)
- Email: harshit.srivastava@example.com

## 🙏 Acknowledgments

- Thanks to all contributors who have helped build this platform
- Inspired by the open-source community's spirit of knowledge sharing
- Special recognition to beta testers and early adopters
- Built with ❤️ for lifelong learners worldwide

## 📞 Support

For questions, issues, or support:

### Documentation
- [User Guide](docs/user-guide.md)
- [API Documentation](docs/api.md)
- [Developer Guide](docs/developer-guide.md)

### Contact
- **Email**: support@skillswap.com
- **Issues**: [GitHub Issues](https://github.com/Harshitsrivastava7/SkillSwap/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Harshitsrivastava7/SkillSwap/discussions)

### Community
- **Discord**: [Join our community](https://discord.gg/skillswap)
- **Twitter**: [@SkillSwapApp](https://twitter.com/skillswapapp)

---

**⭐ If you find this project helpful, please give it a star!**

*Building bridges between learners and teachers, one skill at a time.*
