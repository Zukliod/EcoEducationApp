# Adding Demo Courses to EcoEducation App

This guide explains how to add demo courses to your EcoEducation app for testing and demonstration purposes.

## 🚀 Quick Start - Using the App Interface (Educators Only)

The easiest way to add a demo course is through the app interface, **available only for educators and admins**:

1. **Log in as an educator or admin** (students won't see this option)

2. **Start your app**:
   ```bash
   cd C:\Users\RARCH\awadheshDemo\EcoEducationApp
   npx expo start
   ```

3. **Open the app** and navigate to the **Home** screen

4. **Look for the "Educator Tools - Add Demo Course" card** in the home screen (only visible to educators and admins)

5. **Click "Add Demo Course"** button to instantly add the "Renewable Energy 101" course

6. **Success!** The course will be added to your Firestore database and immediately available to all users

## 👨‍🏫 Educator-Only Features

### Role-Based Access Control
- **Students**: Can only see and take courses, cannot add demo content
- **Educators**: Can add demo courses, create new courses, manage students
- **Admins**: Full access to all educator features plus administrative controls

### Educator Dashboard Features
The Home screen includes special sections for educators:
- **Educator Tools**: Quick access to course creation and student management
- **Demo Course Loader**: One-click demo course installation
- **Analytics Access**: View student progress and course performance

## 📚 What's Included in the Demo Course

### **Renewable Energy 101**
- **Duration**: 120 minutes
- **Difficulty**: Beginner
- **Category**: Energy & Environment

#### **Lessons Included**:
1. **Introduction to Renewable Energy** (15 min)
   - Overview of renewable energy sources
   - Environmental and economic benefits
   - Types of renewable energy

2. **Solar Energy: Harnessing the Sun** (20 min)
   - How photovoltaic cells work
   - Benefits and applications
   - Interactive solar panel calculation

3. **Wind Energy: Power from the Air** (20 min)
   - Wind turbine components and operation
   - Benefits and challenges
   - Wind power facts

4. **Hydroelectric Power: Energy from Water** (20 min)
   - How hydroelectric systems work
   - Types of hydro systems
   - Environmental considerations

5. **Renewable Energy Knowledge Check** (15 min)
   - 5-question multiple choice quiz
   - 80% passing score
   - 3 attempts allowed
   - 15-minute time limit

#### **Achievements Included**:
- 🌱 **Renewable Energy Explorer**: Complete first lesson (10 pts)
- 🏆 **Renewable Energy Master**: Complete entire course (50 pts)

## 🛠️ Advanced Methods

### Method 1: Using the Web Script (Browser Console)

1. Open your Firebase Console in a browser
2. Navigate to your project's Firestore Database
3. Open browser developer tools (F12)
4. In the Console tab, copy and paste the content from:
   ```
   /scripts/addDemoCourseWeb.js
   ```
5. Run the script to add all demo data

### Method 2: Using Firebase Admin SDK

1. Download your Firebase service account key:
   - Go to Firebase Console > Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save the JSON file securely

2. Update the service account in `/scripts/addDemoCourse.js`

3. Install Firebase Admin SDK:
   ```bash
   npm install firebase-admin
   ```

4. Run the script:
   ```bash
   node scripts/addDemoCourse.js
   ```

### Method 3: Manual Firestore Entry

1. Go to Firebase Console > Firestore Database
2. Create the following collections and documents manually using the data from `/scripts/addDemoCourse.js`:
   - Collection: `courses`
   - Collection: `lessons`
   - Collection: `achievements`

## 🔧 Customizing Demo Content

### Adding Your Own Demo Course

1. **Modify the course data** in `/src/components/DemoCourseLoader.tsx`
2. **Update course details**:
   - Change `title`, `description`, `category`
   - Modify `difficulty` and `estimatedTime`
   - Update `imageUrl` with your preferred image

3. **Customize lessons**:
   - Edit lesson content (supports Markdown)
   - Adjust `points` and `estimatedTime`
   - Modify lesson `type` (text, interactive, quiz)

4. **Update quiz questions**:
   - Change quiz questions and answers
   - Adjust `passingScore` and `maxAttempts`
   - Modify `timeLimit`

5. **Add custom achievements**:
   - Create new achievement criteria
   - Update icon URLs
   - Set points and rarity levels

### Course Content Guidelines

**Lesson Content Format**:
- Use Markdown for formatting
- Include emojis for visual appeal
- Structure with headers and bullet points
- Add interactive elements and activities

**Quiz Best Practices**:
- 5-10 questions per quiz
- Mix question types (multiple-choice, true/false)
- Provide clear explanations for answers
- Set appropriate time limits

**Achievement Design**:
- Make criteria clear and achievable
- Use engaging titles and descriptions
- Choose appropriate point values
- Set rarity levels: common, rare, epic, legendary

## 📱 Testing Your Demo Course

1. **Add the course** using any method above
2. **Navigate to Courses** screen in your app
3. **Find your demo course** in the course list
4. **Test the course flow**:
   - Start a lesson
   - Complete lesson content
   - Take quizzes
   - Earn achievements
5. **Check progress tracking** in your profile

## 🚨 Troubleshooting

### Course Not Appearing
- Check if `isPublished` is set to `true`
- Verify course has been added to Firestore
- Restart your app to refresh data

### Quiz Not Working
- Ensure quiz data structure matches the types
- Check that `correctAnswer` indices are correct
- Verify `passingScore` is reasonable (0-100)

### Achievements Not Unlocking
- Check achievement criteria match user actions
- Verify achievement IDs are unique
- Ensure achievement data is in Firestore

### Firebase Errors
- Check your internet connection
- Verify Firebase configuration is correct
- Ensure Firestore rules allow write access
- Check if indexes are deployed for complex queries

## 🎓 Next Steps

After adding your demo course:

1. **Test the complete user flow** from registration to course completion
2. **Add more courses** for different subjects and difficulty levels
3. **Create educator accounts** to manage course content
4. **Set up classrooms** to organize students
5. **Deploy to Firebase Hosting** for production use

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify your Firebase configuration
3. Ensure all dependencies are installed
4. Check Firestore security rules

Happy learning! 🌱📚