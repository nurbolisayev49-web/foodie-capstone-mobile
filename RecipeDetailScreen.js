import React from 'react';
import { ActivityIndicator, Image, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from './theme';

export default function RecipeDetailScreen({ recipe, loading, favorite, onBack, onFavorite }) {
  if (loading || !recipe) return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title="Recipe" onBack={onBack} /><View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={colors.orange} /><Text style={{ marginTop: 9, color: colors.muted, fontSize: 11 }}>Loading recipe details…</Text></View></View>;
  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScreenHeader title="Recipe details" onBack={onBack} action={favorite ? '♥ Saved' : '♡ Save'} onAction={onFavorite} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 34 }}>
        <View style={{ height: 235, backgroundColor: colors.sage }}>{recipe.image ? <Image source={{ uri: recipe.image }} style={{ width: '100%', height: '100%' }} /> : null}</View>
        <View style={{ paddingHorizontal: 18, paddingTop: 18 }}>
          <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }}>{recipe.category?.toUpperCase()}  ·  {recipe.area?.toUpperCase()}</Text>
          <Text style={{ marginTop: 7, color: colors.ink, fontFamily: 'Georgia', fontSize: 27, lineHeight: 33 }}>{recipe.title}</Text>
          <Text style={{ marginTop: 7, color: colors.muted, fontSize: 11 }}>A lovely idea for your next meal.</Text>
        </View>
        <View style={{ marginHorizontal: 16, marginTop: 18, paddingVertical: 13, flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line }}>
          {[[recipe.cookTime || '30 min', 'COOK TIME'], [recipe.servings || '2 servings', 'SERVINGS'], [recipe.calories || '—', 'CALORIES'], [recipe.difficulty || 'Easy', 'LEVEL']].map(([value, label]) => <View key={label} style={{ alignItems: 'center' }}><Text style={{ color: colors.ink, fontSize: 11, fontWeight: '800' }}>{value}</Text><Text style={{ marginTop: 3, color: colors.muted, fontSize: 7, letterSpacing: 0.6 }}>{label}</Text></View>)}
        </View>
        <View style={{ paddingHorizontal: 18, marginTop: 18 }}>
          <Text style={{ marginBottom: 8, color: colors.ink, fontFamily: 'Georgia', fontSize: 21 }}>Ingredients <Text style={{ color: colors.orange, fontSize: 12 }}>· {recipe.ingredients?.length || 0}</Text></Text>
          {(recipe.ingredients || []).map((item, index) => <View key={`${item}-${index}`} style={{ minHeight: 33, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#EEE9E0' }}><Text style={{ width: 24, color: colors.orange, fontSize: 13 }}>○</Text><Text style={{ flex: 1, color: '#566055', fontSize: 11 }}>{item}</Text></View>)}
        </View>
        <View style={{ paddingHorizontal: 18, marginTop: 18 }}>
          <Text style={{ marginBottom: 11, color: colors.ink, fontFamily: 'Georgia', fontSize: 21 }}>Instructions</Text>
          {(recipe.instructions || []).map((step, index) => <View key={`${index}-${step.slice(0, 10)}`} style={{ marginBottom: 12, flexDirection: 'row', alignItems: 'flex-start' }}><View style={{ width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.sage }}><Text style={{ color: colors.green, fontSize: 10, fontWeight: '800' }}>{index + 1}</Text></View><Text style={{ flex: 1, marginLeft: 10, paddingTop: 3, color: '#566055', fontSize: 11, lineHeight: 18 }}>{step}</Text></View>)}
        </View>
        {recipe.source ? <TouchableOpacity onPress={() => Linking.openURL(recipe.source)} style={{ marginHorizontal: 18, marginTop: 6 }}><Text style={{ color: colors.orange, fontSize: 10, fontWeight: '700' }}>View source recipe ↗</Text></TouchableOpacity> : null}
      </ScrollView>
    </View>
  );
}
