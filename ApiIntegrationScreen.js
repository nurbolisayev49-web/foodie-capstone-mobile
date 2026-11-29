import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from './theme';

export default function ApiIntegrationScreen({ onBack, onRefresh, source, message, categories, count }) {
  return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title="Recipe API" onBack={onBack} /><ScrollView contentContainerStyle={{ padding: 18 }}>
    <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }}>EXTERNAL DATA SOURCE</Text><Text style={{ marginTop: 6, color: colors.ink, fontFamily: 'Georgia', fontSize: 25 }}>From kitchens everywhere.</Text><Text style={{ marginTop: 8, color: colors.muted, fontSize: 11, lineHeight: 18 }}>Foodie fetches recipe categories, search results, images, ingredients, and instructions from TheMealDB.</Text>
    <View style={{ marginTop: 20, padding: 15, borderRadius: 9, backgroundColor: colors.white }}><View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: source === 'TheMealDB' ? '#5B9A6D' : '#C18B59' }} /><Text style={{ marginLeft: 8, color: colors.ink, fontSize: 12, fontWeight: '800' }}>{source || 'Waiting for request'}</Text></View><Text style={{ marginTop: 8, color: colors.muted, fontSize: 10 }}>Endpoint: themealdb.com/api/json/v1/1</Text><Text style={{ marginTop: 5, color: colors.muted, fontSize: 10 }}>Loaded recipes: {count}   ·   Categories: {categories.length}</Text>{message ? <Text style={{ marginTop: 8, color: '#A26B4F', fontSize: 10 }}>{message}</Text> : null}</View>
    <TouchableOpacity onPress={onRefresh} style={{ marginTop: 13, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 7, backgroundColor: colors.green }}><Text style={{ color: colors.white, fontSize: 11, fontWeight: '800' }}>Refresh recipe data  ↻</Text></TouchableOpacity>
    <Text style={{ marginTop: 18, color: colors.muted, fontSize: 9, lineHeight: 15 }}>If the service is offline, Foodie keeps the screen usable with a small sample recipe set.</Text>
  </ScrollView></View>;
}
