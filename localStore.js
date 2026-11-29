import AsyncStorage from '@react-native-async-storage/async-storage';

const keys = {
  users: 'foodie.v2.users', session: 'foodie.v2.session', favorites: 'foodie.v2.favorites',
  favoriteRecipes: 'foodie.v2.favoriteRecipes', ownRecipes: 'foodie.v2.ownRecipes', settings: 'foodie.v2.settings',
};

async function read(key, fallback) {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
async function write(key, value) { await AsyncStorage.setItem(key, JSON.stringify(value)); }

export const localStore = {
  getUsers: () => read(keys.users, []),
  saveUsers: (value) => write(keys.users, value),
  getSession: () => read(keys.session, null),
  saveSession: (value) => write(keys.session, value),
  clearSession: () => AsyncStorage.removeItem(keys.session),
  getFavorites: () => read(keys.favorites, []),
  saveFavorites: (value) => write(keys.favorites, value),
  getFavoriteRecipes: () => read(keys.favoriteRecipes, []),
  saveFavoriteRecipes: (value) => write(keys.favoriteRecipes, value),
  getOwnRecipes: () => read(keys.ownRecipes, []),
  saveOwnRecipes: (value) => write(keys.ownRecipes, value),
  getSettings: () => read(keys.settings, { darkMode: false, vegetarian: false, reminders: false }),
  saveSettings: (value) => write(keys.settings, value),
  async getSnapshot() {
    const [session, favorites, favoriteRecipes, ownRecipes, settings, users] = await Promise.all([
      this.getSession(), this.getFavorites(), this.getFavoriteRecipes(), this.getOwnRecipes(), this.getSettings(), this.getUsers(),
    ]);
    return { session, favorites, favoriteRecipes, ownRecipes, settings, accountCount: users.length };
  },
};
