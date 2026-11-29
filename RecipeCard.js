import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { colors } from './theme';

export default function RecipeCard({ recipe, favorite, onPress, onFavorite, compact = false }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.88} style={{ width: compact ? '100%' : '48.5%', marginBottom: 13, overflow: 'hidden', borderRadius: 10, backgroundColor: colors.white }}>
      <View style={{ height: compact ? 104 : 132, backgroundColor: colors.sage }}>
        {recipe.image ? <Image source={{ uri: recipe.image }} style={{ width: '100%', height: '100%' }} /> : null}
        <TouchableOpacity onPress={onFavorite} accessibilityRole="button" accessibilityLabel={favorite ? 'Remove from favorites' : 'Add to favorites'} style={{ position: 'absolute', top: 8, right: 8, width: 31, height: 31, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFFEE' }}>
          <Text style={{ color: favorite ? colors.coral : colors.ink, fontSize: 19 }}>{favorite ? '♥' : '♡'}</Text>
        </TouchableOpacity>
      </View>
      <View style={{ minHeight: compact ? 77 : 88, padding: 10 }}>
        <Text numberOfLines={1} style={{ color: colors.orange, fontSize: 8, fontWeight: '800', letterSpacing: 1 }}>{(recipe.category || 'Recipe').toUpperCase()}</Text>
        <Text numberOfLines={2} style={{ marginTop: 4, color: colors.ink, fontSize: 12, lineHeight: 16, fontWeight: '700' }}>{recipe.title}</Text>
        <Text style={{ marginTop: 5, color: colors.muted, fontSize: 9 }}>◷ {recipe.cookTime || '30 min'}  ·  {recipe.area || recipe.difficulty || 'Foodie pick'}</Text>
      </View>
    </TouchableOpacity>
  );
}
