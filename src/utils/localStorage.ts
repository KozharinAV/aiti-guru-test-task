import { StorageKeys } from "@/constants/texts";

export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving to localStorage:`, error);
    }
  },

  remove: (key: string): void => {
    localStorage.removeItem(key);
  },

  getString: (key: string): string | null => {
    return localStorage.getItem(key);
  },

  setString: (key: string, value: string): void => {
    localStorage.setItem(key, value);
  },
};

export const sessionStorage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = window.sessionStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving to sessionStorage:`, error);
    }
  },

  remove: (key: string): void => {
    window.sessionStorage.removeItem(key);
  },

  getString: (key: string): string | null => {
    return window.sessionStorage.getItem(key);
  },

  setString: (key: string, value: string): void => {
    window.sessionStorage.setItem(key, value);
  },
};

export const getStoredToken = (): string | null => {
  return (
    storage.getString(StorageKeys.AuthToken) ||
    sessionStorage.getString(StorageKeys.AuthToken)
  );
};
