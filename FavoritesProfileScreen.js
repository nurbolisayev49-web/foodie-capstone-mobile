import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import RecipeCard from './RecipeCard';
import { colors } from './theme';

export default function FavoritesProfileScreen({ user, recipes, favorites, onBack, onRecipe, onFavorite, onSettings, onSignOut }) {
  const saved = recipes.filter((recipe) => favorites.includes(recipe.id));
  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScreenHeader title="Saved & Profile" onBack={onBack} action="⚙" onAction={onSettings} />
      <ScrollView contentContainerStyle={{ padding: 17, paddingBottom: 36 }}>
        <View style={{ padding: 17, flexDirection: 'row', alignItems: 'center', borderRadius: 10, backgroundColor: colors.green }}>
          <View style={{ width: 53, height: 53, borderRadius: 27, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EBC593' }}><Text style={{ color: colors.green, fontSize: 23, fontWeight: '800' }}>{user?.username?.[0]?.toUpperCase() || 'F'}</Text></View>
          <View style={{ marginLeft: 12, flex: 1 }}><Text style={{ color: '#F5D5B1', fontSize: 8, fontWeight: '800', letterSpacing: 1.2 }}>YOUR FOODIE PROFILE</Text><Text style={{ marginTop: 4, color: colors.white, fontFamily: 'Georgia', fontSize: 19 }}>{user?.username || 'Foodie cook'}</Text><Text style={{ marginTop: 3, color: '#E5E8DE', fontSize: 10 }}>{user?.email || ''}</Text></View>
          <TouchableOpacity onPress={onSignOut}><Text style={{ color: '#F5D5B1', fontSize: 9, fontWeight: '700' }}>Sign out</Text></TouchableOpacity>
        </View>
        <View style={{ marginTop: 23, marginBottom: 12, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}><View><Text style={{ color: colors.orange, fontSize: 8, fontWeight: '800', letterSpacing: 1.5 }}>YOUR COLLECTION</Text><Text style={{ marginTop: 5, color: colors.ink, fontFamily: 'Georgia', fontSize: 22 }}>Saved favorites</Text></View><Text style={{ color: colors.muted, fontSize: 10 }}>{saved.length} recipes</Text></View>
        {saved.length ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>{saved.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} favorite onPress={() => onRecipe(recipe)} onFavorite={() => onFavorite(recipe)} />)}</View> : <View style={{ minHeight: 190, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.orange, fontSize: 32 }}>♡</Text><Text style={{ marginTop: 8, color: colors.ink, fontFamily: 'Georgia', fontSize: 18 }}>Your saved recipes live here.</Text><Text style={{ marginTop: 5, color: colors.muted, fontSize: 10 }}>Tap the heart on any recipe to keep it.</Text></View>}
      </ScrollView>
    </View>
  );
}
