import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, Image, ActivityIndicator } from 'react-native';
import ExtensionEngine from '../api/ExtensionEngine';
import TVFocusable from '../components/TVFocusable';

const SearchScreen = ({ navigation }: any) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const data = await ExtensionEngine.search(query);
      setResults(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: any) => (
    <TVFocusable
      onPress={() => navigation.navigate('Details', { animeId: item.id })}
      style={styles.card}
    >
      <Image source={{ uri: item.poster_image }} style={styles.poster} />
      <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
    </TVFocusable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchHeader}>
        <TextInput
          style={styles.input}
          placeholder="Search Anime..."
          placeholderTextColor="#666"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          autoFocus={true}
        />
        <TVFocusable onPress={handleSearch} style={styles.searchButton}>
          <Text style={styles.buttonText}>Search</Text>
        </TVFocusable>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#FFD700" />
        </View>
      ) : (
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={5}
          columnWrapperStyle={styles.columnWrapper}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 40 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  searchHeader: { flexDirection: 'row', marginBottom: 30, alignItems: 'center' },
  input: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    padding: 15,
    borderRadius: 8,
    fontSize: 20,
    marginRight: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  searchButton: {
    backgroundColor: '#FFD700',
    padding: 15,
    borderRadius: 8,
    width: 150,
    alignItems: 'center',
  },
  buttonText: { color: '#000', fontSize: 18, fontWeight: 'bold' },
  card: { width: 160, height: 240, margin: 10, backgroundColor: '#1E1E1E' },
  poster: { width: '100%', height: 200, resizeMode: 'cover' },
  title: { color: '#FFF', padding: 5, fontSize: 14, textAlign: 'center' },
  columnWrapper: { justifyContent: 'flex-start' },
});

export default SearchScreen;
