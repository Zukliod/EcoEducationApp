# Android App Crash Troubleshooting Guide

## 🔍 **Common Causes of Android App Crashes After Bundling**

### 1. **Firebase Configuration Issues**
- Missing or incorrect Firebase config
- Network security issues on Android
- Authentication persistence problems

### 2. **React Native Version Compatibility**
- Expo SDK version mismatches
- Native module incompatibilities
- Android target SDK issues

### 3. **Memory and Performance Issues**
- Large bundle sizes
- Memory leaks in components
- Inefficient re-renders

### 4. **Network and Security Issues**
- HTTP vs HTTPS mixed content
- Network security config
- Android 9+ network security policies

## 🛠️ **Step-by-Step Solutions**

### **Solution 1: Fix Firebase Configuration for Android**

The issue might be related to Firebase authentication persistence on Android. Let's update the Firebase config:

```typescript
// src/config/firebase.ts - Android-optimized version
import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  // Your config here
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize auth with proper persistence for React Native
let auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
}

export { auth };
export const firestore = getFirestore(app);
export const storage = getStorage(app);
export default app;
```

### **Solution 2: Add Error Boundaries**

Create an error boundary to catch and display crashes:

```typescript
// src/components/ErrorBoundary.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from 'react-native-paper';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('App crashed:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Oops! Something went wrong</Text>
          <Text style={styles.message}>
            The app encountered an unexpected error. Please try restarting.
          </Text>
          <ScrollView style={styles.errorDetails}>
            <Text style={styles.errorText}>
              {this.state.error?.toString()}
            </Text>
          </ScrollView>
          <Button
            mode="contained"
            onPress={() => this.setState({ hasError: false })}
            style={styles.button}
          >
            Try Again
          </Button>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  errorDetails: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    maxHeight: 200,
  },
  errorText: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#d32f2f',
  },
  button: {
    marginTop: 20,
  },
});

export default ErrorBoundary;
```

### **Solution 3: Update App.tsx with Error Boundary**

```typescript
// App.tsx
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/contexts/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import ErrorBoundary from './src/components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <StatusBar style="auto" />
        <AppNavigator />
      </AuthProvider>
    </ErrorBoundary>
  );
}
```

### **Solution 4: Fix AuthContext for Better Error Handling**

```typescript
// src/contexts/AuthContext.tsx - Enhanced version
import React, { createContext, useState, useContext, useEffect } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, firestore } from '../config/firebase';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  error: string | null;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserData = async (firebaseUser: FirebaseUser) => {
    try {
      setError(null);
      const userDoc = await getDoc(doc(firestore, 'users', firebaseUser.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data() as User;
        setUser(userData);
      } else {
        setError('User data not found');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Failed to load user data');
    }
  };

  const refreshUser = async () => {
    if (firebaseUser) {
      await fetchUserData(firebaseUser);
    }
  };

  const signOut = async () => {
    try {
      setError(null);
      await auth.signOut();
      setUser(null);
      setFirebaseUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
      setError('Failed to sign out');
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        setFirebaseUser(firebaseUser);
        if (firebaseUser) {
          await fetchUserData(firebaseUser);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        setError('Authentication error');
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    firebaseUser,
    loading,
    error,
    signOut,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
```

## 📱 **Android-Specific Testing Steps**

### **Step 1: Check Expo Go Version**
- Update Expo Go app on your Android device
- Clear Expo Go cache: Settings > Apps > Expo Go > Storage > Clear Cache

### **Step 2: Try Tunnel Mode**
```bash
npx expo start --tunnel
```
This bypasses network issues and should work on any device.

### **Step 3: Use Development Build**
If Expo Go continues to crash, try creating a development build:
```bash
npx expo run:android
```

### **Step 4: Check Android Logs**
Connect your device and check logs:
```bash
npx react-native log-android
```

### **Step 5: Test on Web First**
```bash
npx expo start --web
```
If it works on web but not Android, it's likely an Android-specific issue.

## 🔧 **Quick Fixes to Try**

1. **Clear Metro Cache:**
   ```bash
   npx expo start --clear
   ```

2. **Clear Node Modules:**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Update Expo CLI:**
   ```bash
   npm install -g @expo/cli@latest
   ```

4. **Check Android Version:**
   - Ensure Android 5+ (API level 21+)
   - Check available storage space
   - Restart Android device

5. **Network Issues:**
   - Use same WiFi network
   - Disable VPN if active
   - Try mobile hotspot

## 🚨 **If All Else Fails**

1. **Create a minimal test app:**
   ```bash
   npx create-expo-app TestApp
   cd TestApp
   npx expo start
   ```

2. **Test on different device/emulator**

3. **Check device compatibility:**
   - Android version
   - Available RAM
   - Storage space

This should help resolve the Android crash issue! Let me know which solution works for you.