# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter project name: `eco-education-platform`
4. Enable Google Analytics (recommended)
5. Create project

## 2. Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password"
5. Save changes

## 3. Set up Firestore Database

1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (we'll add security rules later)
4. Select a location close to your users
5. Click "Done"

## 4. Enable Storage

1. Go to "Storage"
2. Click "Get started"
3. Accept the default security rules
4. Choose the same location as Firestore
5. Click "Done"

## 5. Enable Hosting

1. Go to "Hosting"
2. Click "Get started"
3. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```
4. Follow the setup instructions

## 6. Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" and select web (</>) icon
4. Register app with nickname: "EcoEducation Web"
5. Copy the Firebase configuration object
6. Replace the placeholder config in `src/config/firebase.ts`

Your config should look like this:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## 7. Set up Firestore Security Rules

Replace the default rules with:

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
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['educator', 'admin'];
    }
    
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['educator', 'admin'];
    }
    
    match /quizzes/{quizId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['educator', 'admin'];
    }
    
    // User progress - users can only access their own
    match /userProgress/{progressId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // Achievements are public read
    match /achievements/{achievementId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // User achievements - users can only access their own
    match /userAchievements/{userAchievementId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
    }
    
    // Schools - read public, write admin
    match /schools/{schoolId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Classrooms - educators can manage their own
    match /classrooms/{classroomId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (resource.data.educatorId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

## 8. Set up Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Users can upload their own profile images
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Course content - educators and admins can upload
    match /courses/{courseId}/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (resource == null || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['educator', 'admin']);
    }
    
    // General resources - admin only
    match /resources/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

## 9. Initialize Firebase in your project

1. Navigate to your project directory
2. Login to Firebase:
   ```bash
   firebase login
   ```
3. Initialize Firebase:
   ```bash
   firebase init
   ```
4. Select the following features:
   - Firestore
   - Hosting
   - Storage
5. Select your existing project
6. Accept defaults for most options

## 10. Deploy to Firebase Hosting

1. Build the web version:
   ```bash
   npm run web
   ```

2. Build for production:
   ```bash
   npm run build:web
   ```

3. Deploy to Firebase:
   ```bash
   firebase deploy
   ```

## 11. Set up sample data (Optional)

You can run the sample data setup script to populate your Firestore with test data:

```bash
npm run setup:sample-data
```

This will create:
- Sample courses and lessons
- Achievement definitions
- Sample schools and classrooms

## Environment Variables

Create a `.env` file in your project root (optional for additional configuration):

```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789
FIREBASE_APP_ID=your_app_id
```

## Testing the Setup

1. Start the development server:
   ```bash
   npm start
   ```

2. Open the app in a web browser
3. Try to register a new account
4. Verify data is being saved to Firestore
5. Test the basic navigation and features

## Troubleshooting

### Common Issues:

1. **Firebase config not found**: Make sure you've replaced the placeholder config in `src/config/firebase.ts`

2. **Authentication errors**: Verify that Email/Password authentication is enabled in Firebase Console

3. **Firestore permission errors**: Check that your security rules are correctly configured

4. **Hosting deployment fails**: Make sure you've initialized Firebase hosting and built the web version

5. **App crashes on mobile**: Ensure all required dependencies are installed and compatible with your Expo SDK version

### Getting Help:

- Check the [Firebase Documentation](https://firebase.google.com/docs)
- Review the [Expo Documentation](https://docs.expo.dev)
- Check the GitHub issues for common problems
- Contact support at support@ecoeducation.app