import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import BrandMark from './BrandMark';
import RecipeCard from './RecipeCard';
import { colors } from './theme';

export default function HomeScreen({ user, categories, category, meals, loading, apiMessage, onCategory, onSearch, onRecipe, favorites, onFavorite, onNavigate }) {
  const [query, setQuery] = useState('');
  const submitSearch = () => onSearch(query);
  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 17, paddingTop: 10, paddingBottom: 11, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <BrandMark compact />
        <TouchableOpacity onPress={() => onNavigate('menu')} accessibilityRole="button" accessibilityLabel="Open settings menu" style={{ width: 39, height: 39, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.sage }}><Text style={{ color: colors.green, fontSize: 19 }}>☰</Text></TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 46, borderBottomWidth: 1, borderTopWidth: 1, borderColor: colors.line }} contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 14, gap: 7 }}>
        {(categories.length ? categories : ['All', 'Breakfast', 'Chicken', 'Dessert', 'Pasta', 'Seafood', 'Vegan', 'Vegetarian', 'Beef', 'Starter', 'Side']).map((item) => (
          <TouchableOpacity key={item} onPress={() => item === 'My Food' ? onNavigate('myFood') : onCategory(item)} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 17, backgroundColor: category === item ? colors.green : '#F0ECE4' }}><Text style={{ color: category === item ? colors.white : colors.muted, fontSize: 10, fontWeight: category === item ? '700' : '500' }}>{item}</Text></TouchableOpacity>
        ))}
        <TouchableOpacity onPress={() => onNavigate('myFood')} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 17, backgroundColor: colors.pale }}><Text style={{ color: colors.orange, fontSize: 10, fontWeight: '800' }}>＋ My Food</Text></TouchableOpacity>
      </ScrollView>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 36 }}>
        <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.7 }}>A LITTLE INSPIRATION FOR YOU</Text>
        <Text style={{ marginTop: 5, color: colors.ink, fontFamily: 'Georgia', fontSize: 27 }}>Hello, {user?.username?.split(' ')[0] || 'cook'}.</Text>
        <Text style={{ marginTop: 4, marginBottom: 15, color: colors.muted, fontSize: 12 }}>What sounds good today?</Text>
        <View style={{ minHeight: 46, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.line, borderRadius: 7, backgroundColor: colors.white }}>
          <Text style={{ marginRight: 7, color: colors.orange, fontSize: 16 }}>⌕</Text>
          <TextInput value={query} onChangeText={setQuery} onSubmitEditing={submitSearch} placeholder="Search a dish or ingredient" placeholderTextColor="#A5A69D" returnKeyType="search" style={{ flex: 1, color: colors.ink, fontSize: 12 }} />
          <TouchableOpacity onPress={submitSearch}><Text style={{ color: colors.green, fontSize: 11, fontWeight: '800' }}>Search</Text></TouchableOpacity>
        </View>
        {category === 'All' && meals[0] ? (
          <TouchableOpacity onPress={() => onRecipe(meals[0])} activeOpacity={0.9} style={{ height: 180, marginTop: 18, marginBottom: 22, overflow: 'hidden', borderRadius: 10, backgroundColor: colors.green }}>
            {meals[0].image ? <Image source={{ uri: meals[0].image }} style={{ width: '100%', height: '100%', position: 'absolute' }} /> : null}
            <View style={StyleSheet.absoluteFillObject} pointerEvents="none"><View style={{ flex: 1, backgroundColor: '#18291F77' }} /></View>
            <View style={{ flex: 1, padding: 16, justifyContent: 'flex-end' }}><Text style={{ color: '#F3D4B0', fontSize: 8, fontWeight: '800', letterSpacing: 1.6 }}>TODAY'S PICK · {meals[0].category?.toUpperCase()}</Text><Text numberOfLines={2} style={{ maxWidth: '85%', marginTop: 5, color: colors.white, fontFamily: 'Georgia', fontSize: 22 }}>{meals[0].title}</Text><Text style={{ marginTop: 7, color: '#F9F4EC', fontSize: 10 }}>◷ {meals[0].cookTime}  ·  {meals[0].difficulty}</Text></View>
            <TouchableOpacity onPress={() => onFavorite(meals[0])} style={{ position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFFE8' }}><Text style={{ color: favorites.includes(meals[0].id) ? colors.coral : colors.green, fontSize: 19 }}>{favorites.includes(meals[0].id) ? '♥' : '♡'}</Text></TouchableOpacity>
          </TouchableOpacity>
        ) : null}
        <View style={{ marginBottom: 11, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}><View><Text style={{ color: colors.orange, fontSize: 8, fontWeight: '800', letterSpacing: 1.7 }}>{category === 'All' ? 'THE RECIPE FEED' : 'EXPLORE'}</Text><Text style={{ marginTop: 4, color: colors.ink, fontFamily: 'Georgia', fontSize: 22 }}>{category === 'All' ? 'Fresh inspiration' : `${category} recipes`}</Text></View><TouchableOpacity onPress={() => onNavigate('api')}><Text style={{ color: colors.green, fontSize: 9, fontWeight: '700' }}>API details ↗</Text></TouchableOpacity></View>
        {apiMessage ? <Text style={{ marginBottom: 9, color: '#9B7156', fontSize: 9 }}>{apiMessage}</Text> : null}
        {loading ? <View style={{ paddingVertical: 30 }}><ActivityIndicator color={colors.orange} /><Text style={{ marginTop: 8, color: colors.muted, fontSize: 10, textAlign: 'center' }}>Finding something delicious…</Text></View> : null}
        {!loading && meals.length === 0 ? <View style={{ paddingVertical: 30, alignItems: 'center' }}><Text style={{ color: colors.ink, fontFamily: 'Georgia', fontSize: 18 }}>No recipes found</Text><Text style={{ marginTop: 5, color: colors.muted, fontSize: 11 }}>Try a different search or category.</Text></View> : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>{meals.slice(category === 'All' ? 1 : 0).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} favorite={favorites.includes(recipe.id)} onPress={() => onRecipe(recipe)} onFavorite={() => onFavorite(recipe)} />)}</View>
        <View style={{ marginTop: 10, paddingVertical: 13, borderTopWidth: 1, borderColor: colors.line, alignItems: 'center' }}><Text style={{ color: colors.muted, fontSize: 9 }}>Food discovery powered by TheMealDB · {meals.length} results</Text></View>
      </ScrollView>
      <View style={{ minHeight: 57, paddingHorizontal: 14, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderColor: colors.line, backgroundColor: colors.paper }}>
        {[['⌂', 'Home', 'home'], ['♡', 'Saved', 'favorites'], ['♧', 'My Food', 'myFood'], ['⚙', 'Profile', 'profile']].map(([icon, label, route]) => <TouchableOpacity key={route} onPress={() => onNavigate(route)} style={{ alignItems: 'center', minWidth: 56 }}><Text style={{ color: colors.green, fontSize: 18 }}>{icon}</Text><Text style={{ marginTop: 1, color: colors.muted, fontSize: 8 }}>{label}</Text></TouchableOpacity>)}
      </View>
    </View>
  );
}
