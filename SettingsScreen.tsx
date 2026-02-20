import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ExtensionEngine from '../api/ExtensionEngine';
import TVFocusable from '../components/TVFocusable';

const SettingsScreen = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    loadCurrentUrl();
  }, []);

  const loadCurrentUrl = async () => {
    const savedUrl = await AsyncStorage.getItem('extension_url');
    if (savedUrl) {
      setCurrentUrl(savedUrl);
      setUrl(savedUrl);
    }
  };

  const handleLoad = async () => {
    if (!url) return;
    setLoading(true);
    const success = await ExtensionEngine.loadExtension(url);
    setLoading(false);
    if (success) {
      setCurrentUrl(url);
      Alert.alert('Success', 'Extension loaded successfully!');
    } else {
      Alert.alert('Error', 'Failed to load extension. Check the URL.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Extension Settings</Text>
      <Text style={styles.label}>Current Extension URL:</Text>
      <Text style={styles.currentUrl}>{currentUrl || 'None loaded'}</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Enter .js Extension URL"
        placeholderTextColor="#666"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TVFocusable onPress={handleLoad} style={styles.button}>
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.buttonText}>Load Extension</Text>
        )}
      </TVFocusable>

      <Text style={styles.info}>
        Note: The extension must be a standalone .js file implementing the required bridge functions.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 40 },
  title: { color: '#FFF', fontSize: 32, fontWeight: 'bold', marginBottom: 30 },
  label: { color: '#AAA', fontSize: 18, marginBottom: 5 },
  currentUrl: { color: '#FFD700', fontSize: 16, marginBottom: 20 },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    padding: 15,
    borderRadius: 8,
    fontSize: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: 250,
  },
  buttonText: { color: '#000', fontSize: 18, fontWeight: 'bold' },
  info: { color: '#666', marginTop: 40, fontSize: 14, fontStyle: 'italic' },
});

export default SettingsScreen;
