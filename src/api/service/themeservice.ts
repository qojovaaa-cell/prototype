const THEME_KEY = 'theme';

const setTheme = (theme: string): void => {
  localStorage.setItem(THEME_KEY, JSON.stringify(theme));
};

const getTheme = (): string | null => {
  const theme = localStorage.getItem(THEME_KEY);
  return theme ? JSON.parse(theme) : null;
};

const removeTheme = (): void => {
  localStorage.removeItem(THEME_KEY);
};

export { setTheme, getTheme, removeTheme };