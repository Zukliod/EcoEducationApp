import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { doc, setDoc } from 'firebase/firestore';
import { firestore } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';

const DemoCourseLoader: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  // Only show this component for educators and admins
  if (!user || (user.role !== 'educator' && user.role !== 'admin')) {
    return null;
  }

  const demoCourseData = {
    title: 'Renewable Energy 101',
    description: 'Learn about renewable energy sources and their impact on our environment. This comprehensive course covers solar, wind, hydro, and other sustainable energy technologies.',
    category: 'Energy & Environment',
    difficulty: 'beginner' as const,
    estimatedTime: 120,
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
    lessons: [
      'lesson-renewable-intro',
      'lesson-solar-energy',
      'lesson-wind-energy', 
      'lesson-hydro-energy',
      'lesson-renewable-quiz'
    ],
    createdBy: 'demo-educator-001',
    isPublished: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const demoLessonsData = [
    {
      id: 'lesson-renewable-intro',
      courseId: 'demo-renewable-energy-101',
      title: 'Introduction to Renewable Energy',
      description: 'Understanding what renewable energy is and why it matters for our planet.',
      content: `# Introduction to Renewable Energy

## What is Renewable Energy?

Renewable energy comes from natural sources that are constantly replenished. Unlike fossil fuels, which can take millions of years to form, renewable energy sources like sunlight, wind, and water are available every day.

## Why Renewable Energy Matters

🌍 **Environmental Benefits:**
- Reduces greenhouse gas emissions
- Decreases air and water pollution
- Helps combat climate change

💰 **Economic Benefits:**
- Creates jobs in new industries
- Reduces energy costs over time
- Decreases dependence on imported fuels

⚡ **Energy Security:**
- Provides energy independence
- Reduces reliance on fossil fuel imports
- Creates a more stable energy supply

## Types of Renewable Energy

1. **Solar Energy** - Power from the sun
2. **Wind Energy** - Power from moving air
3. **Hydroelectric** - Power from moving water
4. **Geothermal** - Power from Earth's heat
5. **Biomass** - Power from organic materials

## Fun Facts

- The sun provides more energy to Earth in one hour than the world uses in a year!
- Wind power is one of the fastest-growing energy sources globally
- Iceland gets 100% of its electricity from renewable sources

Ready to learn more about each type of renewable energy? Let's continue!`,
      type: 'text' as const,
      order: 1,
      points: 10,
      estimatedTime: 15
    },
    {
      id: 'lesson-solar-energy',
      courseId: 'demo-renewable-energy-101',
      title: 'Solar Energy: Harnessing the Sun',
      description: 'Discover how solar panels work and the amazing potential of solar energy.',
      content: `# Solar Energy: Harnessing the Sun

## How Solar Energy Works

Solar energy is captured using photovoltaic (PV) cells, commonly known as solar panels. These cells convert sunlight directly into electricity through the photovoltaic effect.

### The Process:
1. **Photons Hit the Panel** - Sunlight contains particles called photons
2. **Electrons Get Excited** - Photons knock electrons loose from atoms
3. **Current Flows** - Moving electrons create an electric current
4. **Power Generation** - The current is converted to usable electricity

## Benefits of Solar Energy

✅ **Clean and Renewable**
- No emissions during operation
- Infinite supply from the sun

✅ **Cost-Effective**
- Decreasing costs of solar panels
- Low maintenance requirements
- Can reduce electricity bills

✅ **Versatile Applications**
- Residential and commercial use
- Remote area power supply
- Space applications

## Interactive Activity

Calculate how much energy a solar panel could generate:
- Average solar panel: 300 watts
- 5 hours of peak sunlight per day
- Daily energy: 300W × 5h = 1,500 watt-hours (1.5 kWh)
- Monthly energy: 1.5 kWh × 30 days = 45 kWh

A typical home uses about 900 kWh per month, so you'd need about 20 panels!`,
      type: 'interactive' as const,
      order: 2,
      points: 15,
      estimatedTime: 20
    },
    {
      id: 'lesson-wind-energy',
      courseId: 'demo-renewable-energy-101',
      title: 'Wind Energy: Power from the Air',
      description: 'Learn how wind turbines generate clean electricity and the potential of wind power.',
      content: `# Wind Energy: Power from the Air

## How Wind Energy Works

Wind energy is captured using wind turbines that convert the kinetic energy of moving air into electricity.

### Wind Turbine Components:

🗼 **Tower**
- Supports the turbine
- Height typically 250-400 feet
- Taller towers access stronger winds

⚙️ **Rotor Blades**
- Usually 3 blades for optimal efficiency
- Made of fiberglass or carbon fiber
- Can be 100-300 feet long

🔄 **Nacelle**
- Houses the generator and gearbox
- Can rotate to face the wind
- Contains control systems

### The Process:
1. **Wind Strikes Blades** - Moving air hits the curved blades
2. **Blades Rotate** - Aerodynamic design causes rotation
3. **Speed Increase** - Gearbox increases rotation speed
4. **Electricity Generation** - Generator converts rotation to electricity

## Benefits of Wind Energy

✅ **Clean and Renewable**
- No air or water pollution
- No greenhouse gas emissions

✅ **Economic Benefits**
- Creates jobs in manufacturing and maintenance
- Provides income to farmers (land leasing)
- Low operating costs

## Fun Fact
Doubling wind speed increases power by 8 times!`,
      type: 'interactive' as const,
      order: 3,
      points: 15,
      estimatedTime: 20
    },
    {
      id: 'lesson-hydro-energy',
      courseId: 'demo-renewable-energy-101',
      title: 'Hydroelectric Power: Energy from Water',
      description: 'Explore how flowing water generates electricity and the role of hydropower in renewable energy.',
      content: `# Hydroelectric Power: Energy from Water

## How Hydroelectric Power Works

Hydroelectric power harnesses the energy of flowing water to generate electricity. It's one of the oldest and most reliable forms of renewable energy.

### The Process:
1. **Water Collection** - Rivers or reservoirs provide water source
2. **Water Flow** - Water flows through large pipes (penstocks)
3. **Turbine Rotation** - Flowing water spins turbine blades
4. **Electricity Generation** - Turbines drive generators to produce electricity
5. **Power Transmission** - Electricity is sent through power lines

## Types of Hydroelectric Systems

### 🏔️ **Large Hydroelectric Dams**
- Major rivers with large dams
- Generate hundreds of megawatts
- Can power entire cities
- Examples: Hoover Dam, Three Gorges Dam

### 🏞️ **Small Hydroelectric**
- Smaller rivers and streams
- Generate 1-30 MW
- Less environmental impact
- Often community-owned

### 🌊 **Run-of-River Systems**
- Use natural river flow
- No large reservoirs needed
- Lower environmental impact
- Continuous power generation

## Benefits of Hydroelectric Power

✅ **Reliable and Consistent**
- Water flow can be controlled
- Not dependent on weather conditions
- Can provide power 24/7

✅ **Long-lasting Infrastructure**
- Dams can last 50-100+ years
- Low maintenance costs
- Proven technology

✅ **Clean Energy**
- No air pollution
- No greenhouse gas emissions
- Renewable water cycle

💧 **Did You Know?**
- The first hydroelectric plant opened in 1882
- Some dams generate enough power for millions of homes
- Hydropower prevents 200 million tons of CO2 annually in the US`,
      type: 'text' as const,
      order: 4,
      points: 15,
      estimatedTime: 20
    },
    {
      id: 'lesson-renewable-quiz',
      courseId: 'demo-renewable-energy-101',
      title: 'Renewable Energy Knowledge Check',
      description: 'Test your understanding of renewable energy concepts with this comprehensive quiz.',
      content: 'Complete this quiz to test your knowledge of renewable energy sources and earn your course completion badge!',
      type: 'quiz' as const,
      order: 5,
      points: 25,
      estimatedTime: 15,
      quiz: {
        id: 'quiz-renewable-final',
        lessonId: 'lesson-renewable-quiz',
        title: 'Renewable Energy Mastery Quiz',
        questions: [
          {
            id: 'q1',
            question: 'Which renewable energy source provides the most electricity globally?',
            type: 'multiple-choice' as const,
            options: ['Solar', 'Wind', 'Hydroelectric', 'Geothermal'],
            correctAnswer: 2,
            explanation: 'Hydroelectric power provides about 16% of the world\'s electricity, making it the largest source of renewable electricity.',
            points: 5
          },
          {
            id: 'q2',
            question: 'What is the photovoltaic effect?',
            type: 'multiple-choice' as const,
            options: [
              'The process of water flowing through turbines',
              'The conversion of sunlight directly into electricity',
              'The spinning of wind turbine blades',
              'The heating of water using solar energy'
            ],
            correctAnswer: 1,
            explanation: 'The photovoltaic effect is the process by which solar cells convert sunlight directly into electricity using semiconductor materials.',
            points: 5
          },
          {
            id: 'q3',
            question: 'True or False: Wind power increases linearly with wind speed.',
            type: 'true-false' as const,
            options: ['True', 'False'],
            correctAnswer: 1,
            explanation: 'False. Wind power increases with the cube of wind speed. Doubling wind speed increases power by 8 times (2³ = 8).',
            points: 5
          },
          {
            id: 'q4',
            question: 'What are the three main components of a wind turbine?',
            type: 'multiple-choice' as const,
            options: [
              'Tower, rotor blades, and nacelle',
              'Generator, battery, and inverter',
              'Foundation, gearbox, and transformer',
              'Hub, controller, and brake system'
            ],
            correctAnswer: 0,
            explanation: 'The three main components are the tower (supports the turbine), rotor blades (capture wind energy), and nacelle (houses the generator and controls).',
            points: 5
          },
          {
            id: 'q5',
            question: 'Which type of hydroelectric system has the lowest environmental impact?',
            type: 'multiple-choice' as const,
            options: [
              'Large hydroelectric dams',
              'Pumped-storage systems',
              'Run-of-river systems',
              'Reservoir-based systems'
            ],
            correctAnswer: 2,
            explanation: 'Run-of-river systems use natural river flow without large reservoirs, resulting in minimal environmental disruption while still generating clean electricity.',
            points: 5
          }
        ],
        passingScore: 80,
        maxAttempts: 3,
        timeLimit: 15
      }
    }
  ];

  const demoAchievementsData = [
    {
      id: 'achievement-renewable-starter',
      title: 'Renewable Energy Explorer',
      description: 'Completed your first renewable energy lesson',
      iconUrl: '🌱',
      type: 'badge' as const,
      criteria: 'Complete any lesson in Renewable Energy 101',
      points: 10,
      rarity: 'common' as const
    },
    {
      id: 'achievement-renewable-master',
      title: 'Renewable Energy Master',
      description: 'Completed the entire Renewable Energy 101 course',
      iconUrl: '🏆',
      type: 'certificate' as const,
      criteria: 'Complete all lessons in Renewable Energy 101 course',
      points: 50,
      rarity: 'epic' as const
    }
  ];

  const addDemoCourse = async () => {
    setLoading(true);
    try {
      // Add the course
      await setDoc(doc(firestore, 'courses', 'demo-renewable-energy-101'), demoCourseData);

      // Add lessons
      for (const lesson of demoLessonsData) {
        await setDoc(doc(firestore, 'lessons', lesson.id), lesson);
      }

      // Add achievements
      for (const achievement of demoAchievementsData) {
        await setDoc(doc(firestore, 'achievements', achievement.id), achievement);
      }

      Alert.alert(
        'Success! 🎉',
        'Demo course "Renewable Energy 101" has been added to your app!\n\n📚 Course includes:\n• 4 comprehensive lessons\n• 1 final quiz with 5 questions\n• 2 achievements to unlock\n• 120 minutes of educational content',
        [{ text: 'Great!', style: 'default' }]
      );
    } catch (error) {
      console.error('Error adding demo course:', error);
      Alert.alert(
        'Error',
        'Failed to add demo course. Please check your internet connection and try again.',
        [{ text: 'OK', style: 'default' }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>👨‍� Educator Tools - Add Demo Course</Title>
          <Paragraph style={styles.description}>
            As an educator, you can add a comprehensive "Renewable Energy 101" demo course to demonstrate the platform's capabilities to your students.
          </Paragraph>
          <Paragraph style={styles.features}>
            ✅ 4 Interactive Lessons{'\n'}
            ✅ 1 Final Quiz{'\n'}
            ✅ 2 Achievements{'\n'}
            ✅ 120 Minutes of Content
          </Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button
            mode="contained"
            onPress={addDemoCourse}
            disabled={loading}
            style={styles.button}
          >
            {loading ? <ActivityIndicator color="white" /> : 'Add Demo Course'}
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    elevation: 4,
  },
  description: {
    marginTop: 8,
    marginBottom: 12,
  },
  features: {
    marginBottom: 16,
    fontFamily: 'monospace',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  button: {
    marginLeft: 8,
  },
});

export default DemoCourseLoader;