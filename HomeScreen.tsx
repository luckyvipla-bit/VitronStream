import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, ActivityIndicator } from 'react-native';
import ExtensionEngine from '../api/ExtensionEngine';
import TVFocusable from '../components/TVFocusable';

const HomeScreen = ({ navigation }: any) => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHome();
  }, []);

  const loadHome = async () => {
    try {
      const data = await ExtensionEngine.getHomePage();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load home:', error);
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

  const renderCategory = ({ item }: any) => (
    <View style={styles.categoryContainer}>
      <Text style={styles.categoryTitle}>{item.category}</Text>
      <FlatList
        horizontal
        data={item.results}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  centered: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center' },
  categoryContainer: { marginBottom: 30 },
  categoryTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  card: { width: 160, height: 240, marginRight: 15, backgroundColor: '#1E1E1E' },
  poster: { width: '100%', height: 200, resizeMode: 'cover' },
  title: { color: '#FFF', padding: 5, fontSize: 14, textAlign: 'center' },
});

export default HomeScreen;
