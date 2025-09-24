import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { firestore } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Leaderboard } from '../../types';

const { width } = Dimensions.get('window');

const LeaderboardScreen = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState<Leaderboard[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRank, setUserRank] = useState<number | null>(null);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      
      // This would be a cloud function in production to aggregate user data
      // For now, we'll simulate leaderboard data
      const sampleLeaderboard: Leaderboard[] = [
        {
          id: '1',
          userId: 'user1',
          displayName: 'Alex Green',
          points: 2850,
          level: 8,
          badges: 12,
          school: 'Green Valley High',
          grade: '10th',
          rank: 1,
        },
        {
          id: '2',
          userId: 'user2',
          displayName: 'Sarah Earth',
          points: 2650,
          level: 7,
          badges: 10,
          school: 'Eco Academy',
          grade: '11th',
          rank: 2,
        },
        {
          id: '3',
          userId: 'user3',
          displayName: 'Mike Forest',
          points: 2400,
          level: 7,
          badges: 9,
          school: 'Nature School',
          grade: '9th',
          rank: 3,
        },
        {
          id: '4',
          userId: user?.id || 'current',
          displayName: user?.displayName || 'You',
          points: user?.points || 450,
          level: user?.level || 2,
          badges: user?.badges.length || 3,
          school: user?.school || 'Your School',
          grade: user?.grade || 'Your Grade',
          rank: 15,
        },
      ];
      
      setLeaderboard(sampleLeaderboard);
      
      // Find current user's rank
      const currentUserEntry = sampleLeaderboard.find(entry => entry.userId === user?.id);
      if (currentUserEntry) {
        setUserRank(currentUserEntry.rank || null);
      }
      
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return '#FFD700';
      case 2: return '#C0C0C0';
      case 3: return '#CD7F32';
      default: return '#666';
    }
  };

  const LeaderboardItem = ({ item, index }: { item: Leaderboard; index: number }) => {
    const isCurrentUser = item.userId === user?.id;
    
    return (
      <View style={[
        styles.leaderboardItem,
        isCurrentUser && styles.currentUserItem,
        index < 3 && styles.topThreeItem,
      ]}>
        <View style={styles.rankContainer}>
          <Text style={[
            styles.rankText,
            { color: getRankColor(item.rank || index + 1) }
          ]}>
            {getRankIcon(item.rank || index + 1)}
          </Text>
        </View>
        
        <View style={styles.userInfo}>
          <View style={styles.userHeader}>
            <Text style={[
              styles.userName,
              isCurrentUser && styles.currentUserText,
            ]}>
              {item.displayName}
              {isCurrentUser && ' (You)'}
            </Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Lv. {item.level}</Text>
            </View>
          </View>
          
          <Text style={styles.userSchool}>
            {item.school} {item.grade && `• ${item.grade}`}
          </Text>
          
          <View style={styles.userStats}>
            <View style={styles.statItem}>
              <Ionicons name="trophy" size={14} color="#FFD700" />
              <Text style={styles.statText}>{item.points} pts</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="medal" size={14} color="#8E44AD" />
              <Text style={styles.statText}>{item.badges} badges</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const UserRankCard = () => {
    if (!user || userRank === null) return null;
    
    return (
      <View style={styles.userRankCard}>
        <Text style={styles.userRankTitle}>Your Current Rank</Text>
        <View style={styles.userRankContent}>
          <Text style={styles.userRankNumber}>#{userRank}</Text>
          <View style={styles.userRankStats}>
            <Text style={styles.userRankPoints}>{user.points} points</Text>
            <Text style={styles.userRankLevel}>Level {user.level}</Text>
          </View>
        </View>
        <Text style={styles.userRankMotivation}>
          Keep learning to climb higher! 🚀
        </Text>
      </View>
    );
  };

  const Header = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>🏆 Leaderboard</Text>
      <Text style={styles.headerSubtitle}>
        See how you rank among eco-champions
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={leaderboard}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <LeaderboardItem item={item} index={index} />}
        ListHeaderComponent={
          <View>
            <Header />
            <UserRankCard />
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadLeaderboard} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="trophy-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No leaderboard data available</Text>
            <Text style={styles.emptySubtext}>
              Complete lessons to see your ranking!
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
  listContainer: {
    paddingBottom: 20,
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
  userRankCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userRankTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  userRankContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userRankNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginRight: 20,
  },
  userRankStats: {
    alignItems: 'flex-start',
  },
  userRankPoints: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  userRankLevel: {
    fontSize: 14,
    color: '#666',
  },
  userRankMotivation: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  leaderboardItem: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  currentUserItem: {
    borderWidth: 2,
    borderColor: '#4CAF50',
    backgroundColor: '#F8FFF8',
  },
  topThreeItem: {
    borderLeftWidth: 4,
  },
  rankContainer: {
    width: 50,
    alignItems: 'center',
    marginRight: 15,
  },
  rankText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  currentUserText: {
    color: '#4CAF50',
  },
  levelBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '500',
  },
  userSchool: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  userStats: {
    flexDirection: 'row',
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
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

export default LeaderboardScreen;