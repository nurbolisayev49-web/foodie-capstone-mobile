import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, StatusBar, Text, View } from 'react-native';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';
import HomeScreen from './HomeScreen';
import RecipeDetailScreen from './RecipeDetailScreen';
import FavoritesProfileScreen from './FavoritesProfileScreen';
import SettingsMenuScreen from './SettingsMenuScreen';
import SettingsScreen from './SettingsScreen';
import ApiIntegrationScreen from './ApiIntegrationScreen';
import NotificationsScreen from './NotificationsScreen';
import StorageScreen from './StorageScreen';
import MyRecipesScreen from './MyRecipesScreen';
import RecipeFormScreen from './RecipeFormScreen';
import { register, signIn } from './authService';
import { fetchCategories, fetchMealDetails, fetchMeals } from './recipesApi';
import { localStore } from './localStore';
import { cancelFoodieReminders, scheduleDailyReminder, scheduleTestReminder } from './notifications';
import { colors } from './theme';

export default function App() {
  const [route, setRoute] = useState('loading');
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('All');
  const [apiMeals, setApiMeals] = useState([]);
  const [apiSource, setApiSource] = useState('');
  const [apiMessage, setApiMessage] = useState('');
  const [loadingMeals, setLoadingMeals] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [ownRecipes, setOwnRecipes] = useState([]);
  const [settings, setSettings] = useState({ darkMode: false, vegetarian: false, reminders: false });
  const [storageSnapshot, setStorageSnapshot] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [returnRoute, setReturnRoute] = useState('home');

  const allRecipes = useMemo(() => {
    const unique = new Map();
    [...favoriteRecipes, ...ownRecipes, ...apiMeals].forEach((recipe) => unique.set(recipe.id, recipe));
    return [...unique.values()];
  }, [favoriteRecipes, ownRecipes, apiMeals]);

  const loadMeals = async (nextCategory = category, query = '') => {
    setLoadingMeals(true);
    const result = await fetchMeals(nextCategory, query);
    setApiMeals(result.meals);
    setApiSource(result.source);
    setApiMessage(result.error);
    setLoadingMeals(false);
  };

  const refreshStorage = async () => setStorageSnapshot(await localStore.getSnapshot());

  useEffect(() => {
    let active = true;
    (async () => {
      const [session, savedCategories, savedFavorites, savedFavoriteRecipes, savedOwnRecipes, savedSettings] = await Promise.all([
        localStore.getSession(), fetchCategories(), localStore.getFavorites(), localStore.getFavoriteRecipes(), localStore.getOwnRecipes(), localStore.getSettings(),
      ]);
      if (!active) return;
      setUser(session); setCategories(savedCategories); setFavorites(savedFavorites); setFavoriteRecipes(savedFavoriteRecipes); setOwnRecipes(savedOwnRecipes); setSettings(savedSettings);
      setRoute(session ? 'home' : 'login');
      if (session) await loadMeals('All');
      setStorageSnapshot(await localStore.getSnapshot());
    })();
    return () => { active = false; };
  }, []);

  const handleRegister = async (details) => {
    const session = await register(details);
    setUser(session); setRoute('home'); await loadMeals('All'); await refreshStorage();
  };
  const handleLogin = async (details) => {
    const session = await signIn(details);
    setUser(session); setRoute('home'); await loadMeals('All'); await refreshStorage();
  };
  const signOut = async () => {
    await localStore.clearSession(); setUser(null); setRoute('login');
  };
  const toggleFavorite = async (recipeOrId) => {
    const id = typeof recipeOrId === 'string' ? recipeOrId : recipeOrId.id;
    const updated = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
    const cached = typeof recipeOrId === 'string' ? null : recipeOrId;
    const updatedCache = cached && !favoriteRecipes.some((recipe) => recipe.id === id)
      ? [cached, ...favoriteRecipes] : favoriteRecipes;
    setFavorites(updated); setFavoriteRecipes(updatedCache);
    await Promise.all([localStore.saveFavorites(updated), localStore.saveFavoriteRecipes(updatedCache)]);
    await refreshStorage();
  };
  const changeCategory = async (next) => { setCategory(next); await loadMeals(next); };
  const searchRecipes = async (query) => { setCategory(query ? 'Search' : 'All'); await loadMeals('All', query); };
  const openRecipe = async (recipe, origin = route) => {
    setReturnRoute(origin); setSelectedRecipe(recipe); setDetailLoading(!recipe.isMine); setRoute('detail');
    if (!recipe.isMine) {
      const fullRecipe = await fetchMealDetails(recipe.id);
      setSelectedRecipe(fullRecipe || recipe); setDetailLoading(false);
    }
  };
  const goBack = () => {
    if (route === 'detail') { setRoute(returnRoute); return; }
    if (route === 'recipeForm') { setEditingRecipe(null); setRoute('myFood'); return; }
    if (route !== 'home') { setRoute('home'); return; }
    Alert.alert('You are home', 'You are already on the recipe feed.');
  };
  const navigate = (target) => setRoute(target);
  const saveOwnRecipe = async (recipe) => {
    const updated = editingRecipe ? ownRecipes.map((item) => item.id === recipe.id ? recipe : item) : [recipe, ...ownRecipes];
    setOwnRecipes(updated); await localStore.saveOwnRecipes(updated); await refreshStorage(); setEditingRecipe(null); setRoute('myFood');
  };
  const deleteOwnRecipe = async (id) => {
    const updated = ownRecipes.filter((recipe) => recipe.id !== id);
    setOwnRecipes(updated); await localStore.saveOwnRecipes(updated);
    if (favorites.includes(id)) await toggleFavorite(id);
    await refreshStorage();
  };
  const updateSettings = async (next) => { setSettings(next); await localStore.saveSettings(next); await refreshStorage(); };
  const testNotification = async () => scheduleTestReminder(5);
  const configureReminder = async (hour, minute) => scheduleDailyReminder(hour, minute);
  const refreshRecipesFromMenu = async () => { setCategory('All'); await loadMeals('All'); };

  if (route === 'loading') return <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><Text style={{ color: colors.ink, fontFamily: 'Georgia', fontSize: 28 }}>foodie</Text><ActivityIndicator style={{ marginTop: 12 }} color={colors.orange} /></SafeAreaView>;
  if (route === 'login') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><LoginScreen onLogin={handleLogin} onGoSignup={() => setRoute('signup')} /></SafeAreaView>;
  if (route === 'signup') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><SignupScreen onRegister={handleRegister} onGoLogin={() => setRoute('login')} /></SafeAreaView>;
  if (route === 'detail') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><RecipeDetailScreen recipe={selectedRecipe} loading={detailLoading} favorite={favorites.includes(selectedRecipe?.id)} onBack={goBack} onFavorite={() => selectedRecipe && toggleFavorite(selectedRecipe.id)} /></SafeAreaView>;
  if (route === 'favorites' || route === 'profile') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><FavoritesProfileScreen user={user} recipes={allRecipes} favorites={favorites} onBack={goBack} onRecipe={(recipe) => openRecipe(recipe, route)} onFavorite={toggleFavorite} onSettings={() => navigate('settings')} onSignOut={signOut} /></SafeAreaView>;
  if (route === 'menu') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><SettingsMenuScreen onBack={goBack} onNavigate={navigate} onSignOut={signOut} /></SafeAreaView>;
  if (route === 'settings') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><SettingsScreen settings={settings} onChange={updateSettings} onBack={goBack} user={user} /></SafeAreaView>;
  if (route === 'api') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><ApiIntegrationScreen onBack={goBack} onRefresh={refreshRecipesFromMenu} source={apiSource} message={apiMessage} categories={categories} count={apiMeals.length} /></SafeAreaView>;
  if (route === 'notifications') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><NotificationsScreen onBack={goBack} onTest={testNotification} onDaily={configureReminder} enabled={settings.reminders} onEnabled={(value) => updateSettings({ ...settings, reminders: value })} /></SafeAreaView>;
  if (route === 'storage') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><StorageScreen snapshot={storageSnapshot} onBack={goBack} onRefresh={refreshStorage} /></SafeAreaView>;
  if (route === 'myFood') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><MyRecipesScreen recipes={ownRecipes} favorites={favorites} onBack={goBack} onAdd={() => { setEditingRecipe(null); setRoute('recipeForm'); }} onOpen={(recipe) => openRecipe(recipe, 'myFood')} onEdit={(recipe) => { setEditingRecipe(recipe); setRoute('recipeForm'); }} onDelete={deleteOwnRecipe} onFavorite={toggleFavorite} /></SafeAreaView>;
  if (route === 'recipeForm') return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><RecipeFormScreen initialRecipe={editingRecipe} onBack={goBack} onSave={saveOwnRecipe} /></SafeAreaView>;
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}><StatusBar barStyle="dark-content" /><HomeScreen user={user} categories={categories} category={category} meals={apiMeals} loading={loadingMeals} apiMessage={apiMessage} onCategory={changeCategory} onSearch={searchRecipes} onRecipe={(recipe) => openRecipe(recipe, 'home')} favorites={favorites} onFavorite={toggleFavorite} onNavigate={navigate} /></SafeAreaView>;
}
