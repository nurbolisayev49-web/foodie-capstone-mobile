import React from 'react';
import { Text, View } from 'react-native';
import { colors } from './theme';

export default function BrandMark({ compact = false, inverse = false }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={{ width: compact ? 32 : 38, height: compact ? 32 : 38, borderRadius: 14, backgroundColor: inverse ? '#F2C78F' : colors.green, alignItems: 'center', justifyContent: 'center', marginRight: 9 }}>
        <Text style={{ color: inverse ? colors.green : colors.cream, fontSize: compact ? 18 : 21 }}>✦</Text>
      </View>
      <Text style={{ color: inverse ? colors.cream : colors.ink, fontFamily: 'Georgia', fontSize: compact ? 22 : 26, fontWeight: '700', letterSpacing: -0.8 }}>foodie</Text>
    </View>
  );
}
