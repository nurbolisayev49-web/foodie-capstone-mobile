import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import BrandMark from './BrandMark';
import TextField from './TextField';
import { colors } from './theme';

export default function LoginScreen({ onLogin, onGoSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setError(''); setBusy(true);
    try { await onLogin({ email, password }); }
    catch (problem) { setError(problem.message || 'Could not sign in. Check your details.'); }
    finally { setBusy(false); }
  };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 25 }} keyboardShouldPersistTaps="handled">
        <BrandMark />
        <Text style={{ marginTop: 32, color: colors.ink, fontFamily: 'Georgia', fontSize: 31 }}>Come on in.</Text>
        <Text style={{ marginTop: 8, marginBottom: 24, color: colors.muted, fontSize: 13, lineHeight: 20 }}>Your next favorite is waiting.</Text>
        <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" icon="✉" keyboardType="email-address" />
        <TextField label="Password" value={password} onChangeText={setPassword} placeholder="Your password" icon="⌑" secureTextEntry />
        {error ? <View style={{ marginBottom: 13, padding: 11, borderRadius: 6, backgroundColor: '#FBEAE5' }}><Text accessibilityRole="alert" style={{ color: '#A64138', fontSize: 11 }}>{error}</Text></View> : null}
        <TouchableOpacity onPress={submit} disabled={busy} style={{ minHeight: 49, alignItems: 'center', justifyContent: 'center', borderRadius: 7, backgroundColor: colors.green }}><Text style={{ color: colors.white, fontSize: 13, fontWeight: '800' }}>{busy ? 'Signing in…' : 'Log in  →'}</Text></TouchableOpacity>
        <View style={{ marginTop: 21, flexDirection: 'row', justifyContent: 'center' }}><Text style={{ color: colors.muted, fontSize: 12 }}>New to Foodie? </Text><TouchableOpacity onPress={onGoSignup}><Text style={{ color: colors.orange, fontSize: 12, fontWeight: '800' }}>Create account</Text></TouchableOpacity></View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
