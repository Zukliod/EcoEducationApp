#!/bin/bash

# EcoEducation App Setup and Test Script

echo "🌱 EcoEducation App - Setup and Test"
echo "=================================="

# Navigate to project directory
cd "$(dirname "$0")"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

echo "🧹 Clearing Expo cache..."
npx expo r -c

echo "🚀 Starting Expo development server..."
npx expo start

# Instructions for the user
echo ""
echo "🎉 Setup complete! The Expo development server is starting..."
echo ""
echo "📱 To test the app:"
echo "  • Press 'w' to open in web browser"
echo "  • Install Expo Go app on your phone and scan the QR code"
echo "  • Press 'a' for Android emulator (if you have Android Studio)"
echo "  • Press 'i' for iOS simulator (macOS only, requires Xcode)"
echo ""
echo "🔧 Before using the app:"
echo "  1. Set up your Firebase project (see FIREBASE_SETUP.md)"
echo "  2. Update src/config/firebase.ts with your Firebase config"
echo "  3. Enable Authentication and Firestore in Firebase Console"
echo ""
echo "📚 Happy learning! 🌍"