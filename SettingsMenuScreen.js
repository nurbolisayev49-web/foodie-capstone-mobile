import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from './theme';

const links = [['♙', 'Profile & favorites', 'favorites'], ['⌘', 'External recipe API', 'api'], ['⚙', 'Settings', 'settings'], ['◷', 'Notifications', 'notifications'], ['▤', 'Local storage', 'storage'], ['♧', 'My Food recipes', 'myFood']];

export default function SettingsMenuScreen({ onBack, onNavigate, onSignOut }) {
  return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title="Menu" onBack={onBack} /><ScrollView contentContainerStyle={{ padding: 18 }}>
    <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.6 }}>MAKE FOODIE YOURS</Text><Text style={{ marginTop: 6, marginBottom: 17, color: colors.ink, fontFamily: 'Georgia', fontSize: 25 }}>Your kitchen, your way.</Text>
    {links.map(([icon, label, route]) => <TouchableOpacity key={route} onPress={() => onNavigate(route)} style={{ minHeight: 58, marginBottom: 8, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', borderRadius: 8, backgroundColor: colors.white }}><Text style={{ width: 35, color: colors.orange, fontSize: 18 }}>{icon}</Text><Text style={{ flex: 1, color: colors.ink, fontSize: 12, fontWeight: '700' }}>{label}</Text><Text style={{ color: colors.muted, fontSize: 16 }}>›</Text></TouchableOpacity>)}
    <TouchableOpacity onPress={onSignOut} style={{ marginTop: 10, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 7, borderWidth: 1, borderColor: '#E7D6CB' }}><Text style={{ color: colors.coral, fontSize: 11, fontWeight: '700' }}>Sign out of Foodie</Text></TouchableOpacity>
  </ScrollView></View>;
}
