import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from './theme';

function DataRow({ label, value }) {
  return <View style={{ paddingVertical: 11, borderBottomWidth: 1, borderColor: colors.line }}><Text style={{ color: colors.orange, fontSize: 8, fontWeight: '800', letterSpacing: 1 }}>{label.toUpperCase()}</Text><Text selectable style={{ marginTop: 5, color: colors.ink, fontSize: 10, lineHeight: 15 }}>{value}</Text></View>;
}
export default function StorageScreen({ snapshot, onBack, onRefresh }) {
  return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title="Local storage" onBack={onBack} action="↻" onAction={onRefresh} /><ScrollView contentContainerStyle={{ padding: 17 }}>
    <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }}>ON THIS DEVICE</Text><Text style={{ marginTop: 6, marginBottom: 13, color: colors.ink, fontFamily: 'Georgia', fontSize: 24 }}>Your saved Foodie data.</Text>
    <View style={{ paddingHorizontal: 13, borderRadius: 8, backgroundColor: colors.white }}>
      <DataRow label="Storage method" value="AsyncStorage · persistent key/value storage" />
      <DataRow label="Signed-in account" value={snapshot.session ? `${snapshot.session.username} · ${snapshot.session.email}` : 'No active account'} />
      <DataRow label="Accounts on device" value={String(snapshot.accountCount ?? 0)} />
      <DataRow label="Favorite recipe IDs" value={(snapshot.favorites || []).join(', ') || 'No favorites saved'} />
      <DataRow label="My Food recipes" value={(snapshot.ownRecipes || []).map((recipe) => recipe.title).join(', ') || 'No personal recipes saved'} />
      <DataRow label="Settings" value={JSON.stringify(snapshot.settings || {})} />
    </View>
    <TouchableOpacity onPress={onRefresh} style={{ marginTop: 13, minHeight: 43, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.sage }}><Text style={{ color: colors.green, fontSize: 10, fontWeight: '800' }}>Refresh storage snapshot</Text></TouchableOpacity>
  </ScrollView></View>;
}
