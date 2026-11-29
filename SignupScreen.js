import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import BrandMark from './BrandMark';
import TextField from './TextField';
import { colors } from './theme';

export default function SignupScreen({ onRegister, onGoLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setError(''); setBusy(true);
    try { await onRegister({ username, email, password }); }
    catch (problem) { setError(problem.message || 'Could not create account. Try again.'); }
    finally { setBusy(false); }
  };
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 25 }} keyboardShouldPersistTaps="handled">
        <BrandMark />
        <Text style={{ marginTop: 30, color: colors.ink, fontFamily: 'Georgia', fontSize: 30 }}>A good thing starts here.</Text>
        <Text style={{ marginTop: 8, marginBottom: 23, color: colors.muted, fontSize: 13, lineHeight: 20 }}>Create an account to keep your favorite recipes close.</Text>
        <TextField label="Username" value={username} onChangeText={setUsername} placeholder="How should we call you?" icon="♙" autoCapitalize="words" />
        <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" icon="✉" keyboardType="email-address" />
        <TextField label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" icon="⌑" secureTextEntry />
        {error ? <View style={{ marginBottom: 13, padding: 11, borderRadius: 6, backgroundColor: '#FBEAE5' }}><Text accessibilityRole="alert" style={{ color: '#A64138', fontSize: 11 }}>{error}</Text></View> : null}
        <TouchableOpacity onPress={submit} disabled={busy} style={{ minHeight: 49, alignItems: 'center', justifyContent: 'center', borderRadius: 7, backgroundColor: busy ? '#78907D' : colors.green }}><Text style={{ color: colors.white, fontSize: 13, fontWeight: '800' }}>{busy ? 'Creating account…' : 'Create account  →'}</Text></TouchableOpacity>
        <View style={{ marginTop: 21, flexDirection: 'row', justifyContent: 'center' }}><Text style={{ color: colors.muted, fontSize: 12 }}>Already have an account? </Text><TouchableOpacity onPress={onGoLogin}><Text style={{ color: colors.orange, fontSize: 12, fontWeight: '800' }}>Log in</Text></TouchableOpacity></View>
        <Text style={{ marginTop: 18, color: '#A5A69D', fontSize: 9, textAlign: 'center', lineHeight: 14 }}>Your local demo account is saved on this device.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
