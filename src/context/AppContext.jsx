import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_CALENDAR_ITEMS,
  INITIAL_CREATOR_MEMORY,
  INITIAL_DISCOVER_IDEAS,
  INITIAL_LIBRARY_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER_PROFILE,
} from '../data/mockData';

const STORAGE_KEY = 'createai_studio_state_v1';

const AppContext = createContext(null);

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const persisted = loadPersistedState();

  const [userProfile, setUserProfile] = useState(persisted?.userProfile || INITIAL_USER_PROFILE);
  const [creatorMemory, setCreatorMemory] = useState(persisted?.creatorMemory || INITIAL_CREATOR_MEMORY);
  const [calendarItems, setCalendarItems] = useState(persisted?.calendarItems || INITIAL_CALENDAR_ITEMS);
  const [libraryItems, setLibraryItems] = useState(persisted?.libraryItems || INITIAL_LIBRARY_ITEMS);
  const [savedIdeaIds, setSavedIdeaIds] = useState(persisted?.savedIdeaIds || ['idea-1', 'idea-2']);
  const [discoverIdeas] = useState(INITIAL_DISCOVER_IDEAS);
  const [notifications, setNotifications] = useState(persisted?.notifications || INITIAL_NOTIFICATIONS);
  const [workspaceSeed, setWorkspaceSeed] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      const payload = {
        userProfile,
        creatorMemory,
        calendarItems,
        libraryItems,
        savedIdeaIds,
        notifications,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [userProfile, creatorMemory, calendarItems, libraryItems, savedIdeaIds, notifications]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const toggleSaveIdea = useCallback(
    (ideaId) => {
      setSavedIdeaIds((prev) => {
        const exists = prev.includes(ideaId);
        const next = exists ? prev.filter((id) => id !== ideaId) : [...prev, ideaId];
        addToast(exists ? 'Removed idea from saved list' : 'Idea saved to your collection');
        return next;
      });
    },
    [addToast]
  );

  const addLibraryItem = useCallback(
    (item) => {
      const newItem = {
        id: `lib-${Date.now()}`,
        updatedAt: 'Just now',
        tags: ['CreateAI'],
        ...item,
      };
      setLibraryItems((prev) => [newItem, ...prev]);
      addToast(`Saved "${newItem.title}" to My Library`);
      return newItem;
    },
    [addToast]
  );

  const updateLibraryItem = useCallback(
    (id, updates) => {
      setLibraryItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updates, updatedAt: 'Just now' } : item))
      );
      addToast('Project updated in My Library');
    },
    [addToast]
  );

  const deleteLibraryItem = useCallback(
    (id) => {
      setLibraryItems((prev) => prev.filter((item) => item.id !== id));
      addToast('Removed item from My Library', 'info');
    },
    [addToast]
  );

  const addCalendarItem = useCallback(
    (entry) => {
      const newEntry = {
        id: `cal-${Date.now()}`,
        status: 'Draft',
        platform: 'YouTube',
        time: '18:00',
        ...entry,
      };
      setCalendarItems((prev) => [...prev, newEntry]);
      addToast(`Added "${newEntry.title}" to Content Calendar`);
      return newEntry;
    },
    [addToast]
  );

  const updateCalendarItem = useCallback(
    (id, updates) => {
      setCalendarItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
      addToast('Calendar entry updated');
    },
    [addToast]
  );

  const deleteCalendarItem = useCallback(
    (id) => {
      setCalendarItems((prev) => prev.filter((item) => item.id !== id));
      addToast('Calendar entry removed', 'info');
    },
    [addToast]
  );

  const addCharacterToMemory = useCallback(
    (character) => {
      const newChar = {
        id: `char-${Date.now()}`,
        accentGradient: 'from-[#7657FF] to-[#FF5C8A]',
        ...character,
      };
      setCreatorMemory((prev) => ({
        ...prev,
        characters: [newChar, ...prev.characters],
        timeline: [
          {
            id: `mem-${Date.now()}`,
            date: 'Dec 06, 2026',
            title: `Saved character: ${newChar.name}`,
            context: `Added to ${newChar.series || 'Recurring Cast'} for future scripts & storyboards.`,
            type: 'Character',
          },
          ...prev.timeline,
        ],
      }));
      addToast(`Saved "${newChar.name}" to Creator Memory`);
    },
    [addToast]
  );

  const removeCharacterFromMemory = useCallback(
    (id) => {
      setCreatorMemory((prev) => ({
        ...prev,
        characters: prev.characters.filter((c) => c.id !== id),
      }));
      addToast('Character removed from Creator Memory', 'info');
    },
    [addToast]
  );

  const updateMemoryPreferences = useCallback(
    (updates) => {
      setCreatorMemory((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...updates },
      }));
      addToast('Creator Memory preferences saved');
    },
    [addToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'info');
  }, [addToast]);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUserProfile(INITIAL_USER_PROFILE);
    setCreatorMemory(INITIAL_CREATOR_MEMORY);
    setCalendarItems(INITIAL_CALENDAR_ITEMS);
    setLibraryItems(INITIAL_LIBRARY_ITEMS);
    setSavedIdeaIds(['idea-1', 'idea-2']);
    setNotifications(INITIAL_NOTIFICATIONS);
    addToast('Demo workspace restored to initial state', 'info');
  }, [addToast]);

  return (
    <AppContext.Provider
      value={{
        userProfile,
        setUserProfile,
        creatorMemory,
        setCreatorMemory,
        calendarItems,
        addCalendarItem,
        updateCalendarItem,
        deleteCalendarItem,
        libraryItems,
        addLibraryItem,
        updateLibraryItem,
        deleteLibraryItem,
        discoverIdeas,
        savedIdeaIds,
        toggleSaveIdea,
        notifications,
        markAllNotificationsRead,
        workspaceSeed,
        setWorkspaceSeed,
        addCharacterToMemory,
        removeCharacterFromMemory,
        updateMemoryPreferences,
        toasts,
        addToast,
        dismissToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
