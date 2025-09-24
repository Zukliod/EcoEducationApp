import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { firestore } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Course, Lesson, UserProgress } from '../../types';

const { width } = Dimensions.get('window');

const CourseDetailScreen = ({ route, navigation }: any) => {
  const { courseId } = route.params;
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourseData();
  }, [courseId]);

  const loadCourseData = async () => {
    try {
      setLoading(true);
      
      // Load course details
      const courseDoc = await getDoc(doc(firestore, 'courses', courseId));
      if (courseDoc.exists()) {
        const courseData = { id: courseDoc.id, ...courseDoc.data() } as Course;
        setCourse(courseData);

        // Load lessons for this course
        const lessonsQuery = query(
          collection(firestore, 'lessons'),
          where('courseId', '==', courseId)
        );
        const lessonsSnapshot = await getDocs(lessonsQuery);
        const lessonsData = lessonsSnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a: any, b: any) => a.order - b.order) as Lesson[];
        setLessons(lessonsData);

        // Load user progress if user is logged in
        if (user) {
          const progressQuery = query(
            collection(firestore, 'userProgress'),
            where('userId', '==', user.id),
            where('courseId', '==', courseId)
          );
          const progressSnapshot = await getDocs(progressQuery);
          const progressData = progressSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as UserProgress[];
          setUserProgress(progressData);
        }
      }
    } catch (error) {
      console.error('Error loading course data:', error);
      Alert.alert('Error', 'Failed to load course details');
    } finally {
      setLoading(false);
    }
  };

  const getCompletedLessonsCount = () => {
    return userProgress.filter(progress => progress.completed).length;
  };

  const getProgressPercentage = () => {
    if (lessons.length === 0) return 0;
    return (getCompletedLessonsCount() / lessons.length) * 100;
  };

  const isLessonCompleted = (lessonId: string) => {
    return userProgress.some(progress => 
      progress.lessonId === lessonId && progress.completed
    );
  };

  const isLessonUnlocked = (lessonIndex: number) => {
    if (lessonIndex === 0) return true; // First lesson is always unlocked
    const previousLesson = lessons[lessonIndex - 1];
    return isLessonCompleted(previousLesson.id);
  };

  const handleStartLesson = (lesson: Lesson, lessonIndex: number) => {
    if (!isLessonUnlocked(lessonIndex)) {
      Alert.alert('Lesson Locked', 'Complete the previous lesson to unlock this one.');
      return;
    }
    navigation.navigate('Lesson', { lessonId: lesson.id, courseId });
  };

  const LessonCard = ({ lesson, index }: { lesson: Lesson; index: number }) => {
    const completed = isLessonCompleted(lesson.id);
    const unlocked = isLessonUnlocked(index);

    return (
      <TouchableOpacity
        style={[
          styles.lessonCard,
          !unlocked && styles.lockedLessonCard,
          completed && styles.completedLessonCard,
        ]}
        onPress={() => handleStartLesson(lesson, index)}
        disabled={!unlocked}
      >
        <View style={styles.lessonIconContainer}>
          {completed ? (
            <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
          ) : unlocked ? (
            <Ionicons name="play-circle" size={24} color="#2196F3" />
          ) : (
            <Ionicons name="lock-closed" size={24} color="#999" />
          )}
        </View>
        
        <View style={styles.lessonContent}>
          <Text style={[
            styles.lessonTitle,
            !unlocked && styles.lockedText,
          ]}>
            {lesson.title}
          </Text>
          <Text style={[
            styles.lessonDescription,
            !unlocked && styles.lockedText,
          ]} numberOfLines={2}>
            {lesson.description}
          </Text>
          
          <View style={styles.lessonMeta}>
            <View style={styles.lessonMetaItem}>
              <Ionicons name="time-outline" size={14} color={unlocked ? "#666" : "#999"} />
              <Text style={[styles.lessonMetaText, !unlocked && styles.lockedText]}>
                {lesson.estimatedTime} min
              </Text>
            </View>
            <View style={styles.lessonMetaItem}>
              <Ionicons name="trophy-outline" size={14} color={unlocked ? "#666" : "#999"} />
              <Text style={[styles.lessonMetaText, !unlocked && styles.lockedText]}>
                {lesson.points} pts
              </Text>
            </View>
          </View>
        </View>
        
        <Ionicons 
          name="chevron-forward" 
          size={20} 
          color={unlocked ? "#666" : "#999"} 
        />
      </TouchableOpacity>
    );
  };

  if (loading || !course) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#4CAF50', '#2E7D32']}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseDescription}>{course.description}</Text>
          
          <View style={styles.courseStats}>
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={16} color="white" />
              <Text style={styles.statText}>{course.estimatedTime} min</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="book-outline" size={16} color="white" />
              <Text style={styles.statText}>{lessons.length} lessons</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="bar-chart-outline" size={16} color="white" />
              <Text style={styles.statText}>{course.difficulty}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Progress Section */}
      {user && (
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Your Progress</Text>
            <Text style={styles.progressPercentage}>
              {Math.round(getProgressPercentage())}%
            </Text>
          </View>
          
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${getProgressPercentage()}%` }
              ]} 
            />
          </View>
          
          <Text style={styles.progressText}>
            {getCompletedLessonsCount()} of {lessons.length} lessons completed
          </Text>
        </View>
      )}

      {/* Course Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What You'll Learn</Text>
        <View style={styles.overviewCard}>
          <Text style={styles.overviewText}>
            This comprehensive course will teach you about environmental conservation, 
            sustainable practices, and how to make a positive impact on our planet. 
            Through interactive lessons and practical examples, you'll gain the knowledge 
            and tools needed to become an environmental champion.
          </Text>
        </View>
      </View>

      {/* Lessons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Lessons</Text>
        {lessons.map((lesson, index) => (
          <LessonCard key={lesson.id} lesson={lesson} index={index} />
        ))}
      </View>

      {/* Course Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Ionicons name="person-outline" size={20} color="#666" />
            <Text style={styles.infoText}>Created by environmental experts</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={20} color="#666" />
            <Text style={styles.infoText}>
              Created on {new Date(course.createdAt).toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="refresh-outline" size={20} color="#666" />
            <Text style={styles.infoText}>
              Updated on {new Date(course.updatedAt).toLocaleDateString()}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: 10,
    marginBottom: 10,
  },
  headerContent: {
    alignItems: 'center',
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  courseDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  courseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 14,
  },
  progressSection: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  progressPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  overviewCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  overviewText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  lessonCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lockedLessonCard: {
    backgroundColor: '#F5F5F5',
    opacity: 0.7,
  },
  completedLessonCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  lessonIconContainer: {
    marginRight: 15,
  },
  lessonContent: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  lessonDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  lessonMeta: {
    flexDirection: 'row',
    gap: 15,
  },
  lessonMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonMetaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  lockedText: {
    color: '#999',
  },
  infoCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  bottomSpacing: {
    height: 30,
  },
});

export default CourseDetailScreen;