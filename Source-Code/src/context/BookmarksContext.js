import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKMARKS_STORAGE_KEY = '@scamora_bookmarks';

const BookmarksContext = createContext(null);

export function BookmarksProvider({ children }) {
  const [bookmarks, setBookmarks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadBookmarks() {
      try {
        const raw = await AsyncStorage.getItem(BOOKMARKS_STORAGE_KEY);
        if (raw && isMounted) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setBookmarks(parsed);
          }
        }
      } catch (_err) {
        // Start with empty bookmarks if storage fails
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadBookmarks();
    return () => {
      isMounted = false;
    };
  }, []);

  async function persist(nextList) {
    setBookmarks(nextList);
    try {
      await AsyncStorage.setItem(
        BOOKMARKS_STORAGE_KEY,
        JSON.stringify(nextList)
      );
    } catch (_err) {
      // Keep in-memory state if write fails
    }
  }

  function isBookmarked(id) {
    return bookmarks.some((item) => item.id === id);
  }

  async function toggleBookmark(item) {
    if (!item || !item.id) return false;
    const exists = isBookmarked(item.id);
    const nextList = exists
      ? bookmarks.filter((entry) => entry.id !== item.id)
      : [
          {
            ...item,
            savedAt: new Date().toISOString(),
          },
          ...bookmarks,
        ];
    await persist(nextList);
    return !exists;
  }

  async function removeBookmark(id) {
    const nextList = bookmarks.filter((entry) => entry.id !== id);
    await persist(nextList);
  }

  async function clearBookmarks() {
    await persist([]);
  }

  return (
    <BookmarksContext.Provider
      value={{
        bookmarks,
        isLoading,
        isBookmarked,
        toggleBookmark,
        removeBookmark,
        clearBookmarks,
      }}
    >
      {children}
    </BookmarksContext.Provider>
  );
}

export function useBookmarks() {
  const ctx = useContext(BookmarksContext);
  if (!ctx) {
    throw new Error('useBookmarks must be used within a BookmarksProvider');
  }
  return ctx;
}

export default BookmarksContext;
