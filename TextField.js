import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors } from './theme';

export default function TextField({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, autoCapitalize = 'none', icon, multiline = false }) {
  return (
    <View style={{ marginBottom: 13 }}>
      <Text style={{ marginBottom: 7, color: '#657166', fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>{label.toUpperCase()}</Text>
      <View style={{ minHeight: multiline ? 110 : 48, flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center', paddingHorizontal: 13, borderWidth: 1, borderColor: '#E7E2D8', borderRadius: 8, backgroundColor: '#FFFFFF' }}>
        {icon ? <Text style={{ marginRight: 9, marginTop: multiline ? 10 : 0, color: colors.orange, fontSize: 15 }}>{icon}</Text> : null}
        <TextInput
          value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#A5A69D"
          secureTextEntry={secureTextEntry} keyboardType={keyboardType} autoCapitalize={autoCapitalize}
          multiline={multiline} textAlignVertical={multiline ? 'top' : 'center'}
          style={{ flex: 1, minHeight: multiline ? 100 : 46, color: colors.ink, fontSize: 13, paddingVertical: 10 }}
        />
      </View>
    </View>
  );
}
