import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList, ResponseTier, Choice } from '../types';
import { getLessonById } from '../data/lessons';
import { useProgress } from '../context/ProgressContext';

type LessonPlayerRouteProp = RouteProp<RootStackParamList, 'LessonPlayer'>;

const tierConfig = {
  best: { symbol: '✓', label: 'Best Choice!', color: '#4CAF50', bgColor: '#E8F5E9' },
  okay: { symbol: '△', label: 'Okay Choice', color: '#FF9800', bgColor: '#FFF3E0' },
  not_recommended: { symbol: '✗', label: 'Not Recommended', color: '#F44336', bgColor: '#FFEBEE' },
};

export default function LessonPlayerScreen() {
  const navigation = useNavigation();
  const route = useRoute<LessonPlayerRouteProp>();
  const { lessonId } = route.params;
  const { updateLessonProgress, markLessonComplete } = useProgress();

  const lesson = getLessonById(lessonId);

  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  if (!lesson) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Lesson not found</Text>
          <TouchableOpacity style={styles.backButtonLarge} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonLargeText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentScenario = lesson.scenarios[currentScenarioIndex];
  const isLastScenario = currentScenarioIndex === lesson.scenarios.length - 1;
  const progress = ((currentScenarioIndex + 1) / lesson.scenarios.length) * 100;

  const handleChoiceSelect = (choice: Choice) => {
    setSelectedChoice(choice);
    setShowFeedback(true);
    updateLessonProgress(lessonId, currentScenario.id, choice.tier);
  };

  const handleContinue = () => {
    if (isLastScenario) {
      markLessonComplete(lessonId);
      navigation.goBack();
    } else {
      setCurrentScenarioIndex((prev) => prev + 1);
      setSelectedChoice(null);
      setShowFeedback(false);
    }
  };

  const feedback = selectedChoice ? tierConfig[selectedChoice.tier] : null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.lessonTitle} numberOfLines={1}>{lesson.title}</Text>
          <Text style={styles.scenarioCount}>
            {currentScenarioIndex + 1} of {lesson.scenarios.length}
          </Text>
        </View>
        <View style={styles.headerRight} />
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.scenarioContainer}>
          <View style={styles.illustrationPlaceholder}>
            <Text style={styles.illustrationText}>🎨</Text>
            <Text style={styles.illustrationLabel}>Scenario Illustration</Text>
          </View>

          <View style={styles.scenarioTextContainer}>
            <Text style={styles.scenarioTitle}>{currentScenario.title}</Text>
            <Text style={styles.scenarioDescription}>{currentScenario.description}</Text>
          </View>
        </View>

        <View style={styles.choicesContainer}>
          <Text style={styles.choicesTitle}>What would you do?</Text>
          {currentScenario.choices.map((choice) => {
            const isSelected = selectedChoice?.id === choice.id;
            const tier = tierConfig[choice.tier];
            const showResult = showFeedback;

            return (
              <TouchableOpacity
                key={choice.id}
                style={[
                  styles.choiceButton,
                  showResult && isSelected && { backgroundColor: tier.bgColor, borderColor: tier.color },
                  showResult && !isSelected && styles.choiceButtonDimmed,
                ]}
                onPress={() => handleChoiceSelect(choice)}
                disabled={showFeedback}
              >
                <Text
                  style={[
                    styles.choiceText,
                    showResult && isSelected && { color: tier.color, fontWeight: '600' },
                    showResult && !isSelected && styles.choiceTextDimmed,
                  ]}
                >
                  {choice.text}
                </Text>
                {showResult && (
                  <View style={[styles.tierBadge, { backgroundColor: tier.color }]}>
                    <Text style={styles.tierSymbol}>{tier.symbol}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {showFeedback && feedback && selectedChoice && (
        <View style={[styles.feedbackContainer, { backgroundColor: feedback.bgColor }]}>
          <Text style={[styles.feedbackLabel, { color: feedback.color }]}>
            {feedback.symbol} {feedback.label}
          </Text>
          <Text style={styles.feedbackText}>{selectedChoice.feedback}</Text>
          <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueButtonText}>
              {isLastScenario ? 'Finish Lesson' : 'Continue'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    paddingVertical: 8,
    paddingRight: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#6B4EE6',
    fontWeight: '600',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  scenarioCount: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  headerRight: {
    width: 60,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: '#E8E4F8',
    marginHorizontal: 16,
    borderRadius: 2,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#6B4EE6',
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 200,
  },
  scenarioContainer: {
    padding: 16,
  },
  illustrationPlaceholder: {
    height: 180,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E8E4F8',
    borderStyle: 'dashed',
  },
  illustrationText: {
    fontSize: 48,
  },
  illustrationLabel: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  scenarioTextContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
  },
  scenarioTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  scenarioDescription: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  choicesContainer: {
    padding: 16,
  },
  choicesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
  choiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E8E4F8',
  },
  choiceButtonDimmed: {
    opacity: 0.5,
  },
  choiceText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  choiceTextDimmed: {
    color: '#999',
  },
  tierBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  tierSymbol: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  feedbackContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 36,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  feedbackLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 16,
  },
  continueButton: {
    backgroundColor: '#6B4EE6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
  },
  backButtonLarge: {
    backgroundColor: '#6B4EE6',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  backButtonLargeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
