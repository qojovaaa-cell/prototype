import { setTheme } from "./themeservice";

const ACCESS_TOKEN = 'wdna_token';
const USER_INFO = 'user_info';
const TOKEN_EXPIRY_HOURS = 3;

interface TokenData {
  token: string;
  timestamp: number;
}

const setToken = (token: string): void => {
  const tokenData: TokenData = {
    token,
    timestamp: Date.now()
  };
  localStorage.setItem(ACCESS_TOKEN, JSON.stringify(tokenData));
};

const removeToken = (): void => {
  localStorage.removeItem(ACCESS_TOKEN);
};

const setUserInfo = (userInfo: Record<string, any>): void => {
  localStorage.setItem(USER_INFO, JSON.stringify(userInfo));
  setTheme('dark');
};

const getUserInfo = (): Record<string, any> | null => {
  try {
    const userInfo = localStorage.getItem(USER_INFO);
    return userInfo ? JSON.parse(userInfo) : null;
  } catch (error) {
    // If there's an error parsing, remove the corrupted user info
    removeUserInfo();
    return null;
  }
};

const removeUserInfo = (): void => {
  localStorage.removeItem(USER_INFO);
};

// Helper function to check if token is expired without retrieving it
const isTokenExpired = (): boolean => {
  try {
    const tokenDataStr = localStorage.getItem(ACCESS_TOKEN);

    if (!tokenDataStr) {
      return true;
    }

    const tokenData: TokenData = JSON.parse(tokenDataStr);
    const currentTime = Date.now();
    const expiryTime = tokenData.timestamp + (TOKEN_EXPIRY_HOURS * 60 * 60 * 1000);

    return currentTime > expiryTime;
  } catch (error) {
    return true;
  }
};

// Helper function to get remaining time until expiration
const getTokenRemainingTime = (): number => {
  try {
    const tokenDataStr = localStorage.getItem(ACCESS_TOKEN);

    if (!tokenDataStr) {
      return 0;
    }

    const tokenData: TokenData = JSON.parse(tokenDataStr);
    const currentTime = Date.now();
    const expiryTime = tokenData.timestamp + (TOKEN_EXPIRY_HOURS * 60 * 60 * 1000);
    const remainingTime = expiryTime - currentTime;

    return remainingTime > 0 ? remainingTime : 0;
  } catch (error) {
    return 0;
  }
};

const getToken = (): string | null => {
  if (isTokenExpired()) {
    removeToken();
    return null;
  }
  try {
    const tokenDataStr = localStorage.getItem(ACCESS_TOKEN);

    if (!tokenDataStr) {
      return null;
    }

    const tokenData: TokenData = JSON.parse(tokenDataStr);
    const currentTime = Date.now();
    const expiryTime = tokenData.timestamp + (TOKEN_EXPIRY_HOURS * 60 * 60 * 1000); // 3 hours in milliseconds

    // Check if token has expired
    if (currentTime > expiryTime) {
      // Token expired, remove it
      removeToken();
      removeUserInfo(); // Also remove user info when token expires
      return null;
    }

    return tokenData.token;
  } catch (error) {
    // If there's an error parsing, remove the corrupted token
    removeToken();
    return null;
  }
};

export {
  setToken,
  getToken,
  removeToken,
  setUserInfo,
  getUserInfo,
  removeUserInfo,
  isTokenExpired,
  getTokenRemainingTime
};