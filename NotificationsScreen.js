import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from './theme';

export default function NotificationsScreen({ onBack, onTest, onDaily, enabled, onEnabled }) {
  const [hour, setHour] = useState(19);
  const [result, setResult] = useState('No reminder scheduled yet.');
  const updateHour = (change) => setHour((current) => (current + change + 24) % 24);
  const configureDaily = async () => {
    try { await onDaily(hour, 0); onEnabled(true); setResult(`Daily recipe reminder set for ${String(hour).padStart(2, '0')}:00.`); }
    catch (error) { setResult(error.message || 'Could not schedule the reminder.'); }
  };
  const sendTest = async () => {
    try { await onTest(); setResult('Test reminder scheduled. It should appear in about 5 seconds.'); }
    catch (error) { setResult(error.message || 'Could not send the test reminder.'); }
  };
  return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title="Notifications" onBack={onBack} /><ScrollView contentContainerStyle={{ padding: 18 }}>
    <Text style={{ color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }}>A GENTLE NUDGE</Text><Text style={{ marginTop: 6, color: colors.ink, fontFamily: 'Georgia', fontSize: 25 }}>Make room for good food.</Text><Text style={{ marginTop: 7, color: colors.muted, fontSize: 11, lineHeight: 18 }}>Set a daily recipe reminder or send a test alert to confirm notifications are working.</Text>
    <View style={{ marginTop: 20, padding: 15, borderRadius: 9, backgroundColor: colors.white }}>
      <Text style={{ color: colors.ink, fontSize: 12, fontWeight: '800' }}>Daily recipe inspiration</Text><Text style={{ marginTop: 4, color: colors.muted, fontSize: 9 }}>Choose a time for your local reminder.</Text>
      <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18 }}><TouchableOpacity onPress={() => updateHour(-1)} style={{ width: 35, height: 35, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.sage }}><Text style={{ color: colors.green, fontSize: 19 }}>−</Text></TouchableOpacity><Text style={{ color: colors.ink, fontSize: 25, fontWeight: '700' }}>{String(hour).padStart(2, '0')}:00</Text><TouchableOpacity onPress={() => updateHour(1)} style={{ width: 35, height: 35, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.sage }}><Text style={{ color: colors.green, fontSize: 19 }}>＋</Text></TouchableOpacity></View>
      <TouchableOpacity onPress={configureDaily} style={{ marginTop: 14, minHeight: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.green }}><Text style={{ color: colors.white, fontSize: 10, fontWeight: '800' }}>{enabled ? 'Update daily reminder' : 'Enable daily reminder'}</Text></TouchableOpacity>
    </View>
    <TouchableOpacity onPress={sendTest} style={{ marginTop: 12, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.green, borderRadius: 6 }}><Text style={{ color: colors.green, fontSize: 11, fontWeight: '800' }}>Send test notification now</Text></TouchableOpacity>
    <View style={{ marginTop: 14, padding: 12, borderRadius: 7, backgroundColor: colors.sage }}><Text style={{ color: colors.green, fontSize: 10, lineHeight: 16 }}>{result}</Text></View>
    <Text style={{ marginTop: 13, color: colors.muted, fontSize: 9, lineHeight: 15 }}>Local notifications run in Expo Go. Allow notifications when your device asks.</Text>
  </ScrollView></View>;
}
