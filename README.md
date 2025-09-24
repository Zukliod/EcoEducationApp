# EcoEducation App

A gamified environmental education platform for schools and colleges built with React Native, Firebase, and Expo.

## 🚀 Quick Start (2 minutes setup)

**Just received this project folder? Here's how to get it running:**

1. **Install Node.js** if you don't have it: https://nodejs.org/
2. **Open terminal/command prompt** and navigate to this folder
3. **Run these commands:**
   ```bash
   npm install
   npm run web
   ```
4. **Open your browser** to `http://localhost:19006` and start exploring!

The app includes demo data, so you can immediately test all features without any additional setup.

## Features

### 🎯 Gamification
- Points and leveling system
- Badges and achievements
- Leaderboards and competitions
- Daily streaks and challenges

### 📚 Educational Content
- Interactive lessons and courses
- Video content and multimedia
- Quizzes and assessments
- Progress tracking

### 👥 Social Learning
- Classroom management for educators
- Student progress monitoring
- Peer learning and collaboration
- School-wide leaderboards

### 📱 Cross-Platform
- React Native with Expo
- iOS and Android support
- Web deployment via Firebase Hosting
- Offline content support

## Tech Stack

- **Frontend**: React Native with Expo
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Hosting**: Firebase Hosting
- **Navigation**: React Navigation v6
- **UI Components**: React Native Elements, React Native Paper
- **State Management**: React Context API
- **Authentication**: Firebase Auth

## Getting Started

### Prerequisites

Before running this app, make sure you have the following installed on your laptop:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS version
   - Verify installation: Open terminal/command prompt and run `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: Run `npm --version`

3. **Expo CLI** (for mobile development)
   - Install globally: `npm install -g @expo/cli`

### Quick Setup (Recommended for Testing)

If you received this project as a ZIP file, follow these steps:

1. **Extract the ZIP file**
   - Extract to a folder on your laptop (e.g., `C:\EcoEducationApp` or `~/EcoEducationApp`)
   - Open terminal/command prompt and navigate to the extracted folder:
     ```bash
     cd path/to/EcoEducationApp
     ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the web version (easiest to test)**
   ```bash
   npm run web
   ```
   - The app will open in your default web browser at `http://localhost:19006`
   - You can immediately see and interact with the app!

### Full Setup (For Development)

If you want to set up the complete development environment:

1. **Extract and navigate to the project folder**
   ```bash
   cd path/to/EcoEducationApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup (Optional - Demo mode available)**
   
   **Option A: Quick Demo Mode (No Firebase needed)**
   - The app includes demo data and works without Firebase setup
   - Simply run `npm run web` and explore the app with sample content
   
   **Option B: Full Firebase Setup**
   - Create a new Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Enable Storage
   - Copy your Firebase configuration
   - Update `src/config/firebase.ts` with your Firebase config

4. **Run the application**
   ```bash
   # Web version (recommended for quick testing)
   npm run web
   
   # Mobile development (requires additional setup)
   npm run android    # Requires Android Studio
   npm run ios        # Requires Xcode (macOS only)
   ```

### Available Scripts

- `npm run web` - Start web development server
- `npm run start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run build` - Build for production

### Troubleshooting Common Issues

**Issue: "npm command not found"**
- Solution: Install Node.js from https://nodejs.org/

**Issue: Port 19006 already in use**
- Solution: Kill the process or use a different port:
  ```bash
  npx expo start --web --port 3000
  ```

**Issue: Dependencies installation fails**
- Solution: Clear npm cache and retry:
  ```bash
  npm cache clean --force
  npm install
  ```

**Issue: Firebase errors**
- Solution: The app works in demo mode without Firebase. For full functionality, set up Firebase as described above.

### System Requirements

- **Operating System**: Windows 10/11, macOS 10.15+, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Storage**: 2GB free space
- **Internet**: Required for initial setup and Firebase features

### Testing the App

Once running, you can:
1. **Register/Login** - Create a test account or use demo mode
2. **Explore Courses** - Browse environmental education content
3. **Take Quizzes** - Test interactive assessments
4. **View Progress** - See gamification features like points and badges
5. **Check Leaderboard** - View competitive elements

### What to Expect

- **First Launch**: Takes 30-60 seconds to compile and start
- **Hot Reload**: Changes to code automatically refresh the app
- **Demo Data**: Sample courses, users, and progress are pre-loaded
- **Cross-Platform**: Same codebase works on web, Android, and iOS

### Next Steps After Testing

1. **Customize Content**: Modify courses and lessons in the demo data
2. **Setup Firebase**: For production use with real user accounts
3. **Mobile Testing**: Use Expo Go app on your phone to test mobile version
4. **Deployment**: Follow deployment guide for publishing

## Firebase Setup

### Authentication
Enable Email/Password authentication in Firebase Console.

### Firestore Collections

The app uses the following Firestore collections:

- **users**: User profiles and data
- **courses**: Educational courses
- **lessons**: Individual lessons within courses
- **quizzes**: Quiz data and questions
- **userProgress**: User progress tracking
- **achievements**: Available achievements
- **userAchievements**: User-earned achievements
- **leaderboard**: Leaderboard data
- **schools**: School information
- **classrooms**: Classroom management

### Security Rules

Set up Firestore security rules to protect user data:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Public read access for courses and lessons
    match /courses/{courseId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'educator';
    }
    
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'educator';
    }
    
    // User progress - users can only access their own
    match /userProgress/{progressId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Achievements are public read
    match /achievements/{achievementId} {
      allow read: if request.auth != null;
    }
    
    // User achievements - users can only access their own
    match /userAchievements/{userAchievementId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

## Project Structure

```
src/
├── components/          # Reusable UI components
├── config/             # Configuration files
│   └── firebase.ts     # Firebase configuration
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── navigation/         # Navigation setup
│   └── AppNavigator.tsx
├── screens/            # Screen components
│   ├── Auth/           # Authentication screens
│   ├── Home/           # Home dashboard
│   ├── Courses/        # Course-related screens
│   ├── Lessons/        # Lesson screens
│   ├── Quizzes/        # Quiz screens
│   ├── Profile/        # User profile
│   ├── Leaderboard/    # Leaderboard screens
│   └── Achievements/   # Achievement screens
├── services/           # API and service functions
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Features Implementation

### User Roles
- **Students**: Access courses, track progress, earn achievements
- **Educators**: Create/manage courses, monitor student progress
- **Admins**: System administration and content management

### Gamification Elements
- **Points**: Earned by completing lessons and quizzes
- **Levels**: Based on total points accumulated
- **Badges**: Achievements for specific milestones
- **Streaks**: Daily learning consistency tracking
- **Leaderboards**: Compare progress with peers

### Educational Content
- **Courses**: Structured learning paths on environmental topics
- **Lessons**: Individual learning units with various content types
- **Quizzes**: Interactive assessments to test knowledge
- **Resources**: Additional materials and references

## Deployment

### Web Deployment (Firebase Hosting)

1. Build the web version:
   ```bash
   npm run web:build
   ```

2. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

3. Login to Firebase:
   ```bash
   firebase login
   ```

4. Initialize hosting:
   ```bash
   firebase init hosting
   ```

5. Deploy:
   ```bash
   firebase deploy
   ```

### Mobile App Deployment

#### Android
1. Build APK:
   ```bash
   expo build:android
   ```

2. Submit to Google Play Store using Expo's build service or manually

#### iOS
1. Build IPA:
   ```bash
   expo build:ios
   ```

2. Submit to App Store using Expo's build service or manually

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Environment Variables

Create a `.env` file in the root directory:

```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=your_app_id
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Email: support@ecoeducation.app
- Documentation: [Link to documentation]

## Acknowledgments

- Environmental education content partners
- Open source community
- Firebase team for excellent backend services
- Expo team for simplifying React Native development