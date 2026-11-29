import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors } from './theme';

export default function ScreenHeader({ title, onBack, action, onAction }) {
  return (
    <View style={{ height: 56, paddingHorizontal: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: colors.line, backgroundColor: colors.cream }}>
      <TouchableOpacity onPress={onBack} style={{ width: 72 }} accessibilityRole="button" accessibilityLabel="Go back"><Text style={{ color: colors.green, fontSize: 13, fontWeight: '700' }}>‹  Back</Text></TouchableOpacity>
      <Text style={{ flex: 1, textAlign: 'center', color: colors.ink, fontSize: 14, fontWeight: '800' }}>{title}</Text>
      <TouchableOpacity onPress={onAction} style={{ width: 72, alignItems: 'flex-end' }}><Text style={{ color: colors.orange, fontSize: 11, fontWeight: '800' }}>{action || ''}</Text></TouchableOpacity>
    </View>
  );
}
