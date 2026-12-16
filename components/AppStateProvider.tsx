'use client';

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import type { LanguageCode } from '@/lib/data';
import { LoadingScreen } from '@/Helper/Loading';

interface User {
  id: number,
  email: string,
  name: string
}

interface shortlistItem {
  userId: number;
  propertyId: string
}

interface AppStateContextValue {
  shortlistIds: shortlistItem[];
  toggleShortlist: (id: string) => void;
  isShortlisted: (id: string) => boolean;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  shortlistOpen: boolean;
  setShortlistOpen: (open: boolean) => void;
  listPropertyOpen: boolean;
  setListPropertyOpen: (open: boolean) => void;
  signInOpen: boolean;
  setSignInOpen: (open: boolean) => void;
  contactOpen: boolean;
  setContactOpen: (open: boolean) => void;
  user: User | null;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
  refreshUser: () => Promise<void>
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const SHORTLIST_STORAGE_KEY = 'aurelia_shortlist_ids_v1';
const SHORTLIST_EVENT = 'aurelia-shortlist-change';
const EMPTY_SHORTLIST: shortlistItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: shortlistItem[] = EMPTY_SHORTLIST;

function readShortlistSnapshot(): shortlistItem[] {
  if (typeof window === 'undefined') return EMPTY_SHORTLIST;
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_SHORTLIST;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter((item): item is shortlistItem => typeof item.userId === 'number' &&
        typeof item.propertyId === 'string')
      : EMPTY_SHORTLIST;
    return cachedParsed;
  } catch {
    return EMPTY_SHORTLIST;
  }
}

function subscribeShortlist(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(SHORTLIST_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SHORTLIST_EVENT, callback);
  };
}

function getServerShortlistSnapshot(): shortlistItem[] {
  return EMPTY_SHORTLIST;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const shortlistIds = useSyncExternalStore(
    subscribeShortlist,
    readShortlistSnapshot,
    getServerShortlistSnapshot
  );

  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [listPropertyOpen, setListPropertyOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });

      const data = await response.json();

      if (!response.ok) {
        setUser(null);
        return;
      }

      setUser(data.user);
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // logout user
  const logout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

    } finally {
      setUser(null);
    }
  };

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const toggleShortlist = (id: string) => {
    if (!user) return
    const current = readShortlistSnapshot();

    const exists = current.some((item) => item.userId === user.id && item.propertyId === id)

    const next = exists
      ? current.filter(
        (item) => !(item.userId === user.id && item.propertyId === id)
      )
      : [...current, { userId: user.id, propertyId: id }];

    try {
      const serialized = JSON.stringify(next);

      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, serialized);

      cachedRaw = serialized;
      cachedParsed = next;

      window.dispatchEvent(new Event(SHORTLIST_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

const isShortlisted = (id: string) => {
  if (!user) return false;

  return shortlistIds.some(
    (item) => item.userId === user.id && item.propertyId === id
  );
};

  return (
    <AppStateContext.Provider
      value={{
        shortlistIds,
        toggleShortlist,
        isShortlisted,
        language,
        setLanguage,
        shortlistOpen,
        setShortlistOpen,
        listPropertyOpen,
        setListPropertyOpen,
        signInOpen,
        setSignInOpen,
        contactOpen,
        setContactOpen,
        user,
        loading,
        isAuthenticated: !!user,
        refreshUser,
        logout
      }}
    >
      {children}
      <LoadingScreen isLoading={loading} />
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
