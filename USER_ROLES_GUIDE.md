# User Role Testing Guide

This guide explains how to test different user roles in your EcoEducation app.

## 👥 User Roles Overview

Your app supports three user roles with different permissions:

### 🎓 **Student Role**
- **Primary Use**: Learning and taking courses
- **Permissions**:
  - Browse and enroll in published courses
  - Complete lessons and quizzes
  - Earn points and achievements
  - View leaderboard and personal progress
  - Join classrooms created by educators
- **Cannot**: Create courses, add demo content, manage other users

### 👨‍🏫 **Educator Role**
- **Primary Use**: Teaching and course management
- **Permissions**:
  - All student permissions
  - Create and edit courses
  - Add demo courses for testing
  - Manage students and classrooms
  - View student progress analytics
  - Create quizzes and assignments
- **Cannot**: Manage other educators, system administration

### 🔧 **Admin Role**
- **Primary Use**: System administration
- **Permissions**:
  - All educator permissions
  - Manage all users (students and educators)
  - System configuration
  - Database management
  - Analytics across all schools/users

## 🧪 Testing Different Roles

### Method 1: Register with Different Roles

1. **Create Student Account**:
   ```
   - Email: student@test.com
   - Role: Select "Student" during registration
   - School: Any school name
   - Grade: Select appropriate grade
   ```

2. **Create Educator Account**:
   ```
   - Email: educator@test.com
   - Role: Select "Educator" during registration
   - School: Same as student for testing
   ```

3. **Create Admin Account**:
   ```
   - Email: admin@test.com
   - Role: Select "Admin" during registration
   ```

### Method 2: Modify Role in Firebase Console

1. Go to **Firebase Console > Firestore Database**
2. Navigate to **users** collection
3. Find your user document
4. Edit the `role` field to:
   - `"student"` for student access
   - `"educator"` for educator access
   - `"admin"` for admin access
5. Save and restart your app

## 🔍 Testing Role-Specific Features

### Student Login Test
**Expected Behavior**:
- ✅ Home screen shows courses, leaderboard, achievements
- ✅ Can browse and start courses
- ✅ Points and badges system works
- ❌ **NO** "Add Demo Course" button
- ❌ **NO** "Educator Tools" section
- ❌ Cannot create or edit courses

### Educator Login Test
**Expected Behavior**:
- ✅ All student features available
- ✅ **"Educator Tools"** section in home screen
- ✅ **"Add Demo Course"** button visible
- ✅ Additional quick actions (Create Course, Manage Students, Analytics)
- ✅ Course creation and editing capabilities

### Admin Login Test
**Expected Behavior**:
- ✅ All educator features available
- ✅ Additional administrative controls
- ✅ Can manage all users and content
- ✅ System-wide analytics and settings

## 📱 UI Differences by Role

### Home Screen Components

#### All Users See:
- Welcome header with user name
- Level progress and points
- Quick actions (Browse Courses, Leaderboard, Achievements)
- Featured courses section
- Daily eco tip

#### Educators and Admins Also See:
- **"Educator Tools"** section with:
  - Create Course button
  - Manage Students button
  - View Analytics button
- **"Add Demo Course"** card for instant demo content

#### Students Don't See:
- Educator Tools section
- Demo Course Loader
- Course creation options
- Student management features

## 🔐 Firebase Security Rules

Make sure your Firestore rules enforce role-based access:

```javascript
// Example rule for courses collection
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /courses/{courseId} {
      // Anyone can read published courses
      allow read: if resource.data.isPublished == true;
      
      // Only educators and admins can create/edit courses
      allow write: if request.auth != null && 
        (request.auth.token.role == 'educator' || 
         request.auth.token.role == 'admin');
    }
  }
}
```

## 🚨 Troubleshooting Role Issues

### Demo Course Button Still Showing for Students
1. Check if user role is correctly set in Firestore
2. Verify the role check in `DemoCourseLoader.tsx`
3. Restart the app to refresh user context

### Educator Features Not Appearing
1. Ensure user is logged in with educator or admin role
2. Check if AuthContext is properly providing user data
3. Verify role field in user document is exactly `"educator"` or `"admin"`

### Role Not Updating After Firestore Change
1. Log out and log back in
2. Restart the app completely
3. Check if Auth persistence is caching old user data

## 📝 Quick Test Script

Use this checklist to verify role-based features:

```
□ Student Login:
  □ No demo course button
  □ No educator tools section
  □ Can browse courses
  □ Can complete lessons

□ Educator Login:
  □ Demo course button visible
  □ Educator tools section present
  □ Can add demo courses
  □ All student features work

□ Admin Login:
  □ All educator features available
  □ Administrative options present
  □ Full system access
```

## 🎯 Best Practices

1. **Always test with fresh accounts** to avoid cached permissions
2. **Use clear role indicators** in the UI (icons, badges, section titles)
3. **Gracefully hide features** rather than showing error messages
4. **Provide feedback** when role-specific actions are attempted by wrong role
5. **Document role permissions** clearly for your users

This role-based system ensures that educators can efficiently manage course content while students focus on learning! 🎓👨‍🏫