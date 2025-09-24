import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const QuizScreen = ({ route, navigation }: any) => {
  const { quizId, lessonId } = route.params;
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  // Sample quiz data
  const quiz = {
    title: 'Climate Change Quiz',
    questions: [
      {
        id: '1',
        question: 'What is the primary cause of climate change?',
        options: [
          'Natural weather patterns',
          'Greenhouse gas emissions from human activities',
          'Solar radiation changes',
          'Ocean currents'
        ],
        correctAnswer: 1,
        explanation: 'Human activities, particularly burning fossil fuels, are the primary cause of recent climate change.',
      },
      {
        id: '2',
        question: 'Which gas is the most significant contributor to global warming?',
        options: [
          'Oxygen',
          'Nitrogen',
          'Carbon dioxide',
          'Hydrogen'
        ],
        correctAnswer: 2,
        explanation: 'Carbon dioxide is the most significant greenhouse gas contributing to global warming.',
      },
      {
        id: '3',
        question: 'What can individuals do to help reduce climate change?',
        options: [
          'Use renewable energy',
          'Reduce car usage',
          'Recycle and reduce waste',
          'All of the above'
        ],
        correctAnswer: 3,
        explanation: 'All of these actions help reduce greenhouse gas emissions and combat climate change.',
      },
    ]
  };

  const currentQuestionData = quiz.questions[currentQuestion];
  const isLastQuestion = currentQuestion === quiz.questions.length - 1;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex.toString());
  };

  const handleNext = () => {
    if (selectedAnswer === null) {
      Alert.alert('Please select an answer', 'Choose an option before proceeding.');
      return;
    }

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    // Check if answer is correct
    if (parseInt(selectedAnswer) === currentQuestionData.correctAnswer) {
      setScore(score + 1);
    }

    if (isLastQuestion) {
      // Show results
      const finalScore = score + (parseInt(selectedAnswer) === currentQuestionData.correctAnswer ? 1 : 0);
      const percentage = Math.round((finalScore / quiz.questions.length) * 100);
      
      Alert.alert(
        'Quiz Complete!',
        `You scored ${finalScore}/${quiz.questions.length} (${percentage}%)`,
        [
          {
            text: 'Continue',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      // Move to next question
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  const AnswerOption = ({ option, index }: { option: string; index: number }) => {
    const isSelected = selectedAnswer === index.toString();
    
    return (
      <TouchableOpacity
        style={[
          styles.answerOption,
          isSelected && styles.selectedAnswer,
        ]}
        onPress={() => handleAnswerSelect(index)}
      >
        <View style={[
          styles.answerIndicator,
          isSelected && styles.selectedIndicator,
        ]}>
          <Text style={[
            styles.answerLetter,
            isSelected && styles.selectedAnswerLetter,
          ]}>
            {String.fromCharCode(65 + index)}
          </Text>
        </View>
        <Text style={[
          styles.answerText,
          isSelected && styles.selectedAnswerText,
        ]}>
          {option}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{quiz.title}</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[
            styles.progressFill,
            { width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }
          ]} />
        </View>
        <Text style={styles.progressText}>
          Question {currentQuestion + 1} of {quiz.questions.length}
        </Text>
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>
          {currentQuestionData.question}
        </Text>
      </View>

      {/* Answers */}
      <View style={styles.answersContainer}>
        {currentQuestionData.options.map((option, index) => (
          <AnswerOption key={index} option={option} index={index} />
        ))}
      </View>

      {/* Next Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            selectedAnswer === null && styles.disabledButton,
          ]}
          onPress={handleNext}
          disabled={selectedAnswer === null}
        >
          <Text style={styles.nextButtonText}>
            {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
          </Text>
          <Ionicons 
            name={isLastQuestion ? 'checkmark' : 'arrow-forward'} 
            size={20} 
            color="white" 
          />
        </TouchableOpacity>
      </View>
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
  placeholder: {
    width: 34,
  },
  progressContainer: {
    padding: 20,
    backgroundColor: 'white',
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
    textAlign: 'center',
  },
  questionContainer: {
    padding: 20,
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 28,
    textAlign: 'center',
  },
  answersContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  answerOption: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedAnswer: {
    borderColor: '#4CAF50',
    backgroundColor: '#F8FFF8',
  },
  answerIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  selectedIndicator: {
    backgroundColor: '#4CAF50',
  },
  answerLetter: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  selectedAnswerLetter: {
    color: 'white',
  },
  answerText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    lineHeight: 22,
  },
  selectedAnswerText: {
    color: '#333',
    fontWeight: '500',
  },
  bottomContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  nextButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  disabledButton: {
    backgroundColor: '#A5A5A5',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default QuizScreen;