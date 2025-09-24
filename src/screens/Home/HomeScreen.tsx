import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, orderBy, limit, getDocs, where } from 'firebase/firestore';
import { firestore } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Course, UserProgress, Achievement } from '../../types';
import DemoCourseLoader from '../../components/DemoCourseLoader';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalPoints: 0,
    completedCourses: 0,
    currentStreak: 7,
    totalBadges: 0,
  });
  const [recentCourses, setRecentCourses] = useState<Course[]>([]);
  const [recentAchievements, setRecentAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;

    try {
      setLoading(true);
      
      // Load recent courses
      const coursesQuery = query(
        collection(firestore, 'courses'),
        where('isPublished', '==', true),
        orderBy('createdAt', 'desc'),
        limit(3)
      );
      const coursesSnapshot = await getDocs(coursesQuery);
      const courses = coursesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Course[];
      setRecentCourses(courses);

      // Load user progress for stats
      const progressQuery = query(
        collection(firestore, 'userProgress'),
        where('userId', '==', user.id),
        where('completed', '==', true)
      );
      const progressSnapshot = await getDocs(progressQuery);
      const completedCount = progressSnapshot.size;

      // Update stats
      setStats(prev => ({
        ...prev,
        totalPoints: user.points,
        completedCourses: completedCount,
        totalBadges: user.badges.length,
      }));

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon, value, label, color }: any) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const CourseCard = ({ course }: { course: Course }) => (
    <TouchableOpacity
      style={styles.courseCard}
      onPress={() => navigation.navigate('CourseDetail', { courseId: course.id })}
    >
      <View style={styles.courseImagePlaceholder}>
        <Ionicons name="leaf" size={30} color="#4CAF50" />
      </View>
      <View style={styles.courseInfo}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseDescription} numberOfLines={2}>
          {course.description}
        </Text>
        <View style={styles.courseMeta}>
          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>{course.difficulty}</Text>
          </View>
          <Text style={styles.estimatedTime}>{course.estimatedTime} min</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={loadDashboardData} />
      }
    >
      {/* Header */}
      <LinearGradient colors={['#4CAF50', '#2E7D32']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.displayName}! 👋</Text>
            <Text style={styles.subtitle}>Ready to learn something new?</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person-circle" size={40} color="white" />
          </TouchableOpacity>
        </View>

        {/* Level Progress */}
        <View style={styles.levelContainer}>
          <View style={styles.levelInfo}>
            <Text style={styles.levelText}>Level {user?.level}</Text>
            <Text style={styles.pointsText}>{stats.totalPoints} pts</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '60%' }]} />
          </View>
          <Text style={styles.nextLevelText}>240 pts to Level {(user?.level || 1) + 1}</Text>
        </View>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <StatCard
          icon="trophy"
          value={stats.totalPoints}
          label="Total Points"
          color="#FFD700"
        />
        <StatCard
          icon="checkmark-circle"
          value={stats.completedCourses}
          label="Completed"
          color="#4CAF50"
        />
        <StatCard
          icon="flame"
          value={stats.currentStreak}
          label="Day Streak"
          color="#FF6B35"
        />
        <StatCard
          icon="medal"
          value={stats.totalBadges}
          label="Badges"
          color="#8E44AD"
        />
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('Courses')}
          >
            <Ionicons name="book" size={24} color="#4CAF50" />
            <Text style={styles.quickActionText}>Browse Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('Leaderboard')}
          >
            <Ionicons name="podium" size={24} color="#FF6B35" />
            <Text style={styles.quickActionText}>Leaderboard</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('Achievements')}
          >
            <Ionicons name="trophy" size={24} color="#FFD700" />
            <Text style={styles.quickActionText}>Achievements</Text>
          </TouchableOpacity>
        </View>
        
        {/* Educator-specific actions */}
        {(user?.role === 'educator' || user?.role === 'admin') && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 20, fontSize: 18 }]}>👨‍🏫 Educator Tools</Text>
            <View style={styles.quickActionsContainer}>
              <TouchableOpacity
                style={[styles.quickAction, styles.educatorAction]}
                onPress={() => {/* Navigate to course creation */}}
              >
                <Ionicons name="add-circle" size={24} color="#2196F3" />
                <Text style={styles.quickActionText}>Create Course</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.quickAction, styles.educatorAction]}
                onPress={() => {/* Navigate to student management */}}
              >
                <Ionicons name="people" size={24} color="#9C27B0" />
                <Text style={styles.quickActionText}>Manage Students</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.quickAction, styles.educatorAction]}
                onPress={() => {/* Navigate to analytics */}}
              >
                <Ionicons name="analytics" size={24} color="#FF9800" />
                <Text style={styles.quickActionText}>View Analytics</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* Demo Course Loader - Only for Educators */}
      <View style={styles.section}>
        <DemoCourseLoader />
      </View>

      {/* Featured Courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Courses</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Courses')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        {recentCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </View>

      {/* Daily Tip */}
      <View style={styles.section}>
        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={24} color="#FFD700" />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>💡 Eco Tip of the Day</Text>
            <Text style={styles.tipText}>
              Did you know? Turning off lights when you leave a room can save up to 
              10% on your electricity bill and reduce CO2 emissions!
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 5,
  },
  profileButton: {
    padding: 5,
  },
  levelContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
  },
  levelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  levelText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  pointsText: {
    fontSize: 16,
    color: 'white',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    marginBottom: 5,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD700',
    borderRadius: 4,
  },
  nextLevelText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 15,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    width: (width - 55) / 2,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  quickActionText: {
    fontSize: 12,
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
  educatorAction: {
    borderWidth: 2,
    borderColor: '#E3F2FD',
    backgroundColor: '#F8F9FF',
  },
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  courseImagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: '#E8F5E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  courseDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  courseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '500',
  },
  estimatedTime: {
    fontSize: 12,
    color: '#666',
  },
  tipCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipContent: {
    flex: 1,
    marginLeft: 15,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default HomeScreen;