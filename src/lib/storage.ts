export interface SessionEntry {
  category: string;
  icon: string;
  level: string;
  score: number;
  activity: string;
  endedAt: number;
}

export const loadHistory = (): SessionEntry[] => {
  try {
    return JSON.parse(localStorage.getItem('calm-corner-history-v2') || '[]');
  } catch (error) {
    return [];
  }
};

export const saveHistory = (entry: SessionEntry) => {
  const history = loadHistory();
  history.push(entry);
  localStorage.setItem('calm-corner-history-v2', JSON.stringify(history.slice(-12)));
};

export const loadPreferences = () => {
  try {
    return JSON.parse(localStorage.getItem('calm-corner-preferences-v3') || '{}');
  } catch (error) {
    return {};
  }
};

export const savePreferences = (prefs: any) => {
  localStorage.setItem('calm-corner-preferences-v3', JSON.stringify(prefs));
};
