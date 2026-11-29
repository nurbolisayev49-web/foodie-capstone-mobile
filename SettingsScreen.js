import React from 'react';
import { ScrollView, Switch, Text, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from './theme';

function PreferenceRow({ title, description, value, onChange }) {
  return <View style={{ minHeight: 67, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: colors.line }}><View style={{ flex: 1, paddingRight: 10 }}><Text style={{ color: colors.ink, fontSize: 12, fontWeight: '700' }}>{title}</Text><Text style={{ marginTop: 4, color: colors.muted, fontSize: 9 }}>{description}</Text></View><Switch value={value} onValueChange={onChange} trackColor={{ false: '#D9D8CF', true: '#98AD94' }} thumbColor={value ? colors.green : '#F9F9F5'} /></View>;
}

export default function SettingsScreen({ settings, onChange, onBack, user }) {
  return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title="Settings" onBack={onBack} /><ScrollView contentContainerStyle={{ padding: 18 }}>
    <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }}>PREFERENCES</Text><Text style={{ marginTop: 6, marginBottom: 9, color: colors.ink, fontFamily: 'Georgia', fontSize: 25 }}>A few little things.</Text>
    <View style={{ paddingHorizontal: 13, borderRadius: 9, backgroundColor: colors.white }}>
      <PreferenceRow title="Vegetarian ideas" description="Bring more plant-forward recipes into the feed." value={settings.vegetarian} onChange={(value) => onChange({ ...settings, vegetarian: value })} />
      <PreferenceRow title="Dark appearance" description="Use a deeper look for evening browsing." value={settings.darkMode} onChange={(value) => onChange({ ...settings, darkMode: value })} />
      <PreferenceRow title="Cooking reminders" description="Allow Foodie to send local reminders." value={settings.reminders} onChange={(value) => onChange({ ...settings, reminders: value })} />
    </View>
    <Text style={{ marginTop: 21, marginBottom: 7, color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }}>ACCOUNT</Text>
    <View style={{ padding: 14, borderRadius: 8, backgroundColor: colors.white }}><Text style={{ color: colors.ink, fontSize: 12, fontWeight: '700' }}>{user?.username}</Text><Text style={{ marginTop: 4, color: colors.muted, fontSize: 10 }}>{user?.email}</Text><Text style={{ marginTop: 11, color: colors.muted, fontSize: 9 }}>Account data stays on this device in this course demo.</Text></View>
  </ScrollView></View>;
}
