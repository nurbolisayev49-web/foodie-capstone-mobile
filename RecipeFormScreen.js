import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import ScreenHeader from './ScreenHeader';
import TextField from './TextField';
import { colors } from './theme';

const parseLines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean);
export default function RecipeFormScreen({ initialRecipe, onBack, onSave }) {
  const [title, setTitle] = useState(initialRecipe?.title || '');
  const [image, setImage] = useState(initialRecipe?.image || '');
  const [ingredients, setIngredients] = useState((initialRecipe?.ingredients || []).join('\n'));
  const [instructions, setInstructions] = useState((initialRecipe?.instructions || []).join('\n'));
  const chooseImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) { Alert.alert('Photo permission needed', 'Allow photo library access to select a recipe picture.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.85 });
    if (!result.canceled && result.assets?.[0]?.uri) setImage(result.assets[0].uri);
  };
  const save = () => {
    const items = parseLines(ingredients); const steps = parseLines(instructions);
    if (!title.trim() || !items.length || !steps.length) { Alert.alert('Complete the recipe', 'Add a title, at least one ingredient, and one instruction step.'); return; }
    onSave({ id: initialRecipe?.id || `mine-${Date.now()}`, title: title.trim(), image: image.trim() || 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80', category: initialRecipe?.category || 'My Food', area: 'Home kitchen', cookTime: initialRecipe?.cookTime || '30 min', servings: initialRecipe?.servings || '2 servings', calories: initialRecipe?.calories || '—', difficulty: initialRecipe?.difficulty || 'Easy', ingredients: items, instructions: steps, isMine: true });
  };
  return <View style={{ flex: 1, backgroundColor: colors.cream }}><ScreenHeader title={initialRecipe ? 'Edit recipe' : 'New recipe'} onBack={onBack} action="Save" onAction={save} /><KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 17, paddingBottom: 36 }}>
    <Text style={{ marginBottom: 13, color: colors.ink, fontFamily: 'Georgia', fontSize: 23 }}>{initialRecipe ? 'A little update.' : 'A recipe worth keeping.'}</Text>
    <TextField label="Recipe name" value={title} onChangeText={setTitle} placeholder="e.g. Sunday tomato soup" autoCapitalize="sentences" />
    <Text style={{ marginTop: 2, marginBottom: 8, color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1.2 }}>RECIPE IMAGE</Text>
    <TouchableOpacity onPress={chooseImage} style={{ minHeight: 82, marginBottom: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: '#D6CABB', borderRadius: 7, backgroundColor: colors.paper }}><Text style={{ color: colors.orange, fontSize: 18 }}>＋</Text><Text style={{ marginTop: 3, color: colors.ink, fontSize: 10, fontWeight: '700' }}>Upload a photo from your library</Text></TouchableOpacity>
    <TextField label="Image URL (optional)" value={image} onChangeText={setImage} placeholder="https://…" />{image ? <Image source={{ uri: image }} style={{ width: '100%', height: 120, marginBottom: 10, borderRadius: 6, backgroundColor: colors.sage }} /> : null}
    <TextField label="Ingredients · one per line" value={ingredients} onChangeText={setIngredients} placeholder={'2 cups flour\n1 cup milk\nA pinch of salt'} multiline autoCapitalize="sentences" />
    <TextField label="Step-by-step instructions · one per line" value={instructions} onChangeText={setInstructions} placeholder={'Preheat the oven.\nMix ingredients in a bowl.\nBake until golden.'} multiline autoCapitalize="sentences" />
    <TouchableOpacity onPress={save} style={{ minHeight: 47, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: colors.green }}><Text style={{ color: colors.white, fontSize: 11, fontWeight: '800' }}>{initialRecipe ? 'Save changes' : 'Save recipe'}  →</Text></TouchableOpacity>
  </ScrollView></KeyboardAvoidingView></View>;
}
