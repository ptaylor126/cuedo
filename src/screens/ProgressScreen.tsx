import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProgress } from '../context/ProgressContext';

export default function ProgressScreen() {
  const { progress } = useProgress();

  const completedLessons = Object.values(progress.lessonsProgress).filter(
    (lp) => lp.isCompleted
  ).length;

  const totalResponses =
    Object.values(progress.lessonsProgress).reduce(
      (acc, lp) => ({
        best: acc.best + lp.bestResponses,
        okay: acc.okay + lp.okayResponses,
        notRecommended: acc.notRecommended + lp.notRecommendedResponses,
      }),
      { best: 0, okay: 0, notRecommended: 0 }
    );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Progress</Text>
        <Text style={styles.subtitle}>Keep up the great work!</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.statsGrid}>
          <View style={styles.statCardLarge}>
            <Text style={styles.statEmoji}>⭐</Text>
            <Text style={styles.statNumberLarge}>{progress.totalStars}</Text>
            <Text style={styles.statLabelLarge}>Total Stars</Text>
          </View>

          <View style={styles.statRow}>
            <View style={styles.statCardSmall}>
              <Text style={styles.statNumber}>{progress.currentStreak}</Text>
              <Text style={styles.statLabel}>Day Streak 🔥</Text>
            </View>
            <View style={styles.statCardSmall}>
              <Text style={styles.statNumber}>{completedLessons}</Text>
              <Text style={styles.statLabel}>Lessons Done ✅</Text>
            </View>
          </View>
        </View>

        <View style={styles.responseBreakdown}>
          <Text style={styles.sectionTitle}>Your Choices</Text>

          <View style={styles.responseRow}>
            <View style={[styles.responseCard, styles.responseBest]}>
              <Text style={styles.responseSymbol}>✓</Text>
              <Text style={styles.responseNumber}>{totalResponses.best}</Text>
              <Text style={styles.responseLabel}>Best</Text>
            </View>
            <View style={[styles.responseCard, styles.responseOkay]}>
              <Text style={styles.responseSymbol}>△</Text>
              <Text style={styles.responseNumber}>{totalResponses.okay}</Text>
              <Text style={styles.responseLabel}>Okay</Text>
            </View>
            <View style={[styles.responseCard, styles.responseNot]}>
              <Text style={styles.responseSymbol}>✗</Text>
              <Text style={styles.responseNumber}>{totalResponses.notRecommended}</Text>
              <Text style={styles.responseLabel}>Learning</Text>
            </View>
          </View>
        </View>

        <View style={styles.placeholder}>
          <Text style={styles.placeholderEmoji}>📊</Text>
          <Text style={styles.placeholderText}>
            Detailed progress charts and achievements will appear here
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6B4EE6',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  statsGrid: {
    marginBottom: 24,
  },
  statCardLarge: {
    backgroundColor: '#6B4EE6',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 12,
  },
  statEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  statNumberLarge: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statLabelLarge: {
    fontSize: 16,
    color: '#E8E4F8',
    marginTop: 4,
  },
  statRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCardSmall: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#6B4EE6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6B4EE6',
  },
  statLabel: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  responseBreakdown: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  responseRow: {
    flexDirection: 'row',
    gap: 12,
  },
  responseCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  responseBest: {
    backgroundColor: '#E8F5E9',
  },
  responseOkay: {
    backgroundColor: '#FFF3E0',
  },
  responseNot: {
    backgroundColor: '#FFEBEE',
  },
  responseSymbol: {
    fontSize: 24,
    marginBottom: 4,
  },
  responseNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  responseLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  placeholder: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E8E4F8',
    borderStyle: 'dashed',
  },
  placeholderEmoji: {
    fontSize: 32,
    marginBottom: 12,
  },
  placeholderText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
