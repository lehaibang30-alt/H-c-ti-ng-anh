import React, { useState, useCallback, useEffect } from 'react';
import { Page, UserProgress, Notification, AIPracticeHistoryItem } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import VocabularyPage from './components/VocabularyPage';
import GrammarPage from './components/GrammarPage';
import QuizPage from './components/QuizPage';
import AIPracticePage from './components/AIPracticePage';
import MusicPage from './components/MusicPage';
import FlashcardPage from './components/FlashcardPage';
import GamesPage from './components/GamesPage';
import FruitMatchPage from './components/FruitMatchPage';
import SettingsPage from './components/SettingsPage';
import WordMatchGame from './components/WordMatchGame';
import NotificationContainer from './components/Notification';
import GrammarExercisePage from './components/GrammarExercisePage';
import AnnouncementsPage from './components/AnnouncementsPage';
import ReadingPage from './components/ReadingPage';
import PronunciationPracticePage from './components/PronunciationPracticePage';
import StatsPage from './components/StatsPage';
import AIPracticeConversationPage from './components/AIPracticeConversationPage';

import { appData } from './data';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [activeGrammarId, setActiveGrammarId] = useState<string | null>(null);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [activeFlashcardTopicId, setActiveFlashcardTopicId] = useState<string | null>(null);
  const [activeReadingId, setActiveReadingId] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<Notification[]>([]);

  const initialUserProgress: UserProgress = {
    level: 1,
    xp: 0,
    progress: {},
    ttsVoice: 'en-US',
    interfaceMode: 'mobile',
    dailyGoal: 50,
    streak: 0,
    lastStudiedDate: null,
    xpToday: 0,
    fruitMatchLevel: 'easy',
    xpHistory: [],
    aiPracticeHistory: [],
  };

  const [userProgress, setUserProgress] = useState<UserProgress>(initialUserProgress);

  const addNotification = useCallback((message: string, type: Notification['type'] = 'info') => {
    const id = new Date().getTime();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  }, []);

  const saveProgress = useCallback((newProgress: UserProgress) => {
    setUserProgress(newProgress);
    localStorage.setItem('langProUserProgress', JSON.stringify(newProgress));
  }, []);

  useEffect(() => {
    const savedProgress = localStorage.getItem('langProUserProgress');
    let loadedProgress: UserProgress;

    if (savedProgress) {
      loadedProgress = { ...initialUserProgress, ...JSON.parse(savedProgress) };
    } else {
      loadedProgress = initialUserProgress;
    }
    
    const today = new Date().toISOString().split('T')[0];
    const lastStudied = loadedProgress.lastStudiedDate;

    if (lastStudied) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayString = yesterday.toISOString().split('T')[0];

      if (lastStudied === today) {
        // Same day, do nothing to streak
      } else if (lastStudied !== yesterdayString) {
        // Streak broken
        loadedProgress.streak = 0;
        loadedProgress.xpToday = 0;
      }
    } else {
        loadedProgress.streak = 0;
        loadedProgress.xpToday = 0;
    }
    
    setUserProgress(loadedProgress);
  }, []);


  const addXP = useCallback((amount: number) => {
    setUserProgress(prev => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let requiredXP = appData.levels.getRequiredXP(newLevel);
      let leveledUp = false;

      while (newXp >= requiredXP) {
        newXp -= requiredXP;
        newLevel++;
        requiredXP = appData.levels.getRequiredXP(newLevel);
        leveledUp = true;
      }

      if (leveledUp) {
        addNotification(`🎉 You've reached Level ${newLevel}!`, 'success');
      }
      
      const today = new Date().toISOString().split('T')[0];
      let newStreak = prev.streak;
      let newXpToday = prev.xpToday;
      let newXpHistory = [...(prev.xpHistory || [])];

      if (prev.lastStudiedDate !== today) {
        newXpToday = 0; 
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toISOString().split('T')[0];
        if (prev.lastStudiedDate === yesterdayString) {
            newStreak = prev.streak + 1;
        } else {
            newStreak = 1; 
        }
      }

      const goalAchieved = newXpToday < prev.dailyGoal && (newXpToday + amount) >= prev.dailyGoal;
      if(goalAchieved) {
          addNotification(`⭐ Daily goal of ${prev.dailyGoal} XP reached!`, 'success');
      }
      
      const todayEntry = newXpHistory.find(entry => entry.date === today);
      if(todayEntry) {
          todayEntry.xp += amount;
      } else {
          newXpHistory.push({ date: today, xp: amount });
      }
      
      if(newXpHistory.length > 7) {
          newXpHistory = newXpHistory.slice(newXpHistory.length - 7);
      }

      const newProgress = { 
        ...prev, 
        xp: newXp, 
        level: newLevel,
        xpToday: newXpToday + amount,
        lastStudiedDate: today,
        streak: newStreak,
        xpHistory: newXpHistory,
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress, addNotification]);

  const addAIPracticeToHistory = (item: AIPracticeHistoryItem) => {
      setUserProgress(prev => {
          const newHistory = [item, ...prev.aiPracticeHistory].slice(0, 5);
          const newProgress = { ...prev, aiPracticeHistory: newHistory };
          saveProgress(newProgress);
          return newProgress;
      });
  };

  const navigateTo = (newPage: Page, id: string | null = null) => {
    setPage(newPage);
    if (newPage === 'vocabulary') setActiveTopicId(id);
    if (newPage === 'grammar' || newPage === 'grammar-exercise') setActiveGrammarId(id);
    if (newPage === 'quiz') setActiveQuizId(id);
    if (newPage === 'flashcard') setActiveFlashcardTopicId(id);
    if (newPage === 'reading') setActiveReadingId(id);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage navigateTo={navigateTo} userProgress={userProgress}/>;
      case 'vocabulary':
        return <VocabularyPage activeTopicId={activeTopicId} setActiveTopicId={setActiveTopicId} addXP={addXP} navigateTo={navigateTo} ttsVoice={userProgress.ttsVoice} />;
      case 'grammar':
        return <GrammarPage activeGrammarId={activeGrammarId} setActiveGrammarId={setActiveGrammarId} navigateTo={navigateTo} />;
      case 'grammar-exercise':
        return <GrammarExercisePage grammarId={activeGrammarId!} addXP={addXP} navigateTo={navigateTo} addNotification={addNotification} />;
      case 'quiz':
        return <QuizPage activeQuizId={activeQuizId} setActiveQuizId={setActiveQuizId} addXP={addXP} navigateTo={navigateTo} addNotification={addNotification} />;
      case 'ai-practice':
        return <AIPracticePage history={userProgress.aiPracticeHistory} onNewCheck={addAIPracticeToHistory} />;
      case 'music':
        return <MusicPage />;
      case 'flashcard':
        return <FlashcardPage topicId={activeFlashcardTopicId!} onExit={() => navigateTo('vocabulary', activeFlashcardTopicId)} ttsVoice={userProgress.ttsVoice} />;
      case 'games':
        return <GamesPage navigateTo={navigateTo} />;
      case 'fruit-match':
        return <FruitMatchPage addXP={addXP} navigateTo={navigateTo} userProgress={userProgress} saveProgress={saveProgress} addNotification={addNotification}/>;
      case 'word-match-game':
        return <WordMatchGame addXP={addXP} navigateTo={navigateTo} addNotification={addNotification} />;
      case 'settings':
        return <SettingsPage userProgress={userProgress} setUserProgress={saveProgress} />;
      case 'announcements':
          return <AnnouncementsPage />;
      case 'reading':
          return <ReadingPage activeReadingId={activeReadingId} setActiveReadingId={setActiveReadingId} navigateTo={navigateTo} addXP={addXP} />;
      case 'pronunciation-practice':
          return <PronunciationPracticePage addXP={addXP} />;
      case 'stats':
          return <StatsPage userProgress={userProgress} />;
      case 'ai-conversation':
          return <AIPracticeConversationPage />;
      default:
        return <HomePage navigateTo={navigateTo} userProgress={userProgress} />;
    }
  };
  
  const containerClasses = `flex flex-col min-h-screen relative pb-20 transition-all duration-300 ${
      userProgress.interfaceMode === 'desktop'
        ? 'md:max-w-5xl md:my-4 md:rounded-2xl md:shadow-2xl md:mx-auto'
        : 'max-w-2xl mx-auto'
  }`;

  return (
    <div className="bg-[#EBECF0] min-h-screen text-[#333333]">
      <NotificationContainer notifications={notifications} />
      <div className={containerClasses}>
        <Header userProgress={userProgress} />
        <main className="flex-grow p-4 sm:p-6">
          {renderPage()}
        </main>
        <Footer currentPage={page} navigateTo={navigateTo} />
      </div>
    </div>
  );
};

export default App;
