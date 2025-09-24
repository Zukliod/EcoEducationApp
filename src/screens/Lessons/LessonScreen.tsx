import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const LessonScreen = ({ route, navigation }: any) => {
  const { lessonId, courseId } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lesson</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="ellipsis-vertical" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.lessonContainer}>
          <Text style={styles.lessonTitle}>Introduction to Climate Change</Text>
          
          <View style={styles.videoPlaceholder}>
            <Ionicons name="play-circle" size={60} color="#4CAF50" />
            <Text style={styles.videoText}>Video Lesson</Text>
          </View>

          <View style={styles.textContent}>
            <Text style={styles.contentTitle}>What is Climate Change?</Text>
            <Text style={styles.contentText}>
              Climate change refers to long-term shifts in global or regional climate patterns. 
              It is largely attributed to increased levels of greenhouse gases in the atmosphere, 
              primarily from human activities such as burning fossil fuels.
            </Text>

            <Text style={styles.contentTitle}>Key Concepts:</Text>
            <View style={styles.bulletPoint}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
              <Text style={styles.bulletText}>Greenhouse gases trap heat in the atmosphere</Text>
            </View>
            <View style={styles.bulletPoint}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
              <Text style={styles.bulletText}>Human activities increase greenhouse gas concentrations</Text>
            </View>
            <View style={styles.bulletPoint}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
              <Text style={styles.bulletText}>Rising temperatures affect weather patterns globally</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.completeButton}
            onPress={() => {
              // Mark lesson as complete
              navigation.goBack();
            }}
          >
            <Text style={styles.completeButtonText}>Mark as Complete</Text>
            <Ionicons name="checkmark" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  menuButton: {
    padding: 5,
  },
  content: {
    flex: 1,
  },
  lessonContainer: {
    padding: 20,
  },
  lessonTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  videoPlaceholder: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 40,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  videoText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  textContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  contentText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  bulletPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bulletText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
    flex: 1,
  },
  completeButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  completeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LessonScreen;