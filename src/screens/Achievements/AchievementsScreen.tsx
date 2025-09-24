import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { firestore } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Achievement, UserAchievement } from '../../types';

const { width } = Dimensions.get('window');

const AchievementsScreen = () => {
  const { user } = useAuth();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Learning', 'Progress', 'Streak', 'Social', 'Special'];

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      setLoading(true);
      
      // For demo purposes, we'll use sample data
      // In production, this would load from Firestore
      const sampleAchievements: Achievement[] = [
        {
          id: '1',
          title: 'First Steps',
          description: 'Complete your first lesson',
          iconUrl: '🌱',
          type: 'badge',
          criteria: 'Complete 1 lesson',
          points: 50,
          rarity: 'common',
        },
        {
          id: '2',
          title: 'Eco Warrior',
          description: 'Complete 10 lessons',
          iconUrl: '🌍',
          type: 'badge',
          criteria: 'Complete 10 lessons',
          points: 200,
          rarity: 'rare',
        },
        {
          id: '3',
          title: 'Climate Champion',
          description: 'Complete a climate change course',
          iconUrl: '🏆',
          type: 'certificate',
          criteria: 'Complete climate course',
          points: 500,
          rarity: 'epic',
        },
        {
          id: '4',
          title: 'Streak Master',
          description: 'Maintain a 7-day learning streak',
          iconUrl: '🔥',
          type: 'badge',
          criteria: '7-day streak',
          points: 300,
          rarity: 'rare',
        },
        {
          id: '5',
          title: 'Knowledge Seeker',
          description: 'Reach 1000 points',
          iconUrl: '📚',
          type: 'badge',
          criteria: '1000 points earned',
          points: 100,
          rarity: 'common',
        },
        {
          id: '6',
          title: 'Planet Protector',
          description: 'Complete all conservation courses',
          iconUrl: '🌟',
          type: 'certificate',
          criteria: 'Complete all conservation courses',
          points: 1000,
          rarity: 'legendary',
        },
      ];

      setAchievements(sampleAchievements);

      // Sample user achievements (achievements the user has earned)
      const sampleUserAchievements: UserAchievement[] = [
        {
          id: '1',
          userId: user?.id || '',
          achievementId: '1',
          earnedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          criteria: 'Completed first lesson',
        },
        {
          id: '2',
          userId: user?.id || '',
          achievementId: '5',
          earnedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          criteria: 'Reached 1000 points',
        },
      ];

      setUserAchievements(sampleUserAchievements);

    } catch (error) {
      console.error('Error loading achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const isAchievementEarned = (achievementId: string) => {
    return userAchievements.some(ua => ua.achievementId === achievementId);
  };

  const getUserAchievement = (achievementId: string) => {
    return userAchievements.find(ua => ua.achievementId === achievementId);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#4CAF50';
      case 'rare': return '#2196F3';
      case 'epic': return '#9C27B0';
      case 'legendary': return '#FF9800';
      default: return '#666';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return ['#FFD700', '#FFA000'];
      case 'epic': return ['#E1BEE7', '#9C27B0'];
      case 'rare': return ['#BBDEFB', '#2196F3'];
      default: return ['#C8E6C9', '#4CAF50'];
    }
  };

  const AchievementCard = ({ achievement }: { achievement: Achievement }) => {
    const earned = isAchievementEarned(achievement.id);
    const userAchievement = getUserAchievement(achievement.id);

    return (
      <TouchableOpacity
        style={[
          styles.achievementCard,
          !earned && styles.unearned,
        ]}
        activeOpacity={0.7}
      >
        <View style={[
          styles.iconContainer,
          { borderColor: getRarityColor(achievement.rarity) }
        ]}>
          <Text style={styles.achievementIcon}>
            {earned ? achievement.iconUrl : '🔒'}
          </Text>
          {earned && (
            <View style={styles.earnedBadge}>
              <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
            </View>
          )}
        </View>

        <View style={styles.achievementContent}>
          <View style={styles.achievementHeader}>
            <Text style={[
              styles.achievementTitle,
              !earned && styles.unearnedText,
            ]}>
              {achievement.title}
            </Text>
            <View style={[
              styles.rarityBadge,
              { backgroundColor: getRarityColor(achievement.rarity) }
            ]}>
              <Text style={styles.rarityText}>
                {achievement.rarity.toUpperCase()}
              </Text>
            </View>
          </View>

          <Text style={[
            styles.achievementDescription,
            !earned && styles.unearnedText,
          ]}>
            {achievement.description}
          </Text>

          <View style={styles.achievementFooter}>
            <View style={styles.criteriaContainer}>
              <Ionicons 
                name="information-circle-outline" 
                size={14} 
                color={earned ? "#666" : "#999"} 
              />
              <Text style={[
                styles.criteriaText,
                !earned && styles.unearnedText,
              ]}>
                {achievement.criteria}
              </Text>
            </View>

            <View style={styles.pointsContainer}>
              <Ionicons 
                name="trophy-outline" 
                size={14} 
                color={earned ? "#FFD700" : "#999"} 
              />
              <Text style={[
                styles.pointsText,
                !earned && styles.unearnedText,
              ]}>
                {achievement.points} pts
              </Text>
            </View>
          </View>

          {earned && userAchievement && (
            <View style={styles.earnedInfo}>
              <Text style={styles.earnedText}>
                Earned on {userAchievement.earnedAt.toLocaleDateString()}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const CategoryChip = ({ category, isSelected, onPress }: any) => (
    <TouchableOpacity
      style={[styles.categoryChip, isSelected && styles.selectedCategoryChip]}
      onPress={onPress}
    >
      <Text style={[styles.categoryChipText, isSelected && styles.selectedCategoryChipText]}>
        {category}
      </Text>
    </TouchableOpacity>
  );

  const Stats = () => {
    const earnedCount = userAchievements.length;
    const totalCount = achievements.length;
    const totalPoints = userAchievements.reduce((sum, ua) => {
      const achievement = achievements.find(a => a.id === ua.achievementId);
      return sum + (achievement?.points || 0);
    }, 0);

    return (
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{earnedCount}</Text>
          <Text style={styles.statLabel}>Earned</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalCount - earnedCount}</Text>
          <Text style={styles.statLabel}>Remaining</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalPoints}</Text>
          <Text style={styles.statLabel}>Bonus Points</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏅 Achievements</Text>
        <Text style={styles.headerSubtitle}>
          Unlock badges and certificates by learning
        </Text>
      </View>

      <Stats />

      <View style={styles.filterSection}>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <CategoryChip
              category={item}
              isSelected={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          style={styles.categoryList}
        />
      </View>

      <FlatList
        data={achievements}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AchievementCard achievement={item} />}
        style={styles.achievementsList}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadAchievements} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="trophy-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No achievements found</Text>
            <Text style={styles.emptySubtext}>
              Start learning to unlock your first achievement!
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  filterSection: {
    marginBottom: 15,
  },
  categoryList: {
    paddingHorizontal: 15,
  },
  categoryChip: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedCategoryChip: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  selectedCategoryChipText: {
    color: 'white',
  },
  achievementsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  achievementCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  unearned: {
    backgroundColor: '#F8F8F8',
    opacity: 0.7,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    position: 'relative',
  },
  achievementIcon: {
    fontSize: 24,
  },
  earnedBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 2,
  },
  achievementContent: {
    flex: 1,
  },
  achievementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  achievementTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  rarityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rarityText: {
    fontSize: 10,
    color: 'white',
    fontWeight: 'bold',
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  achievementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  criteriaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  criteriaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointsText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    fontWeight: '500',
  },
  unearnedText: {
    color: '#999',
  },
  earnedInfo: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  earnedText: {
    fontSize: 12,
    color: '#4CAF50',
    fontStyle: 'italic',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 15,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
    textAlign: 'center',
  },
});

export default AchievementsScreen;