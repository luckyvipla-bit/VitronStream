import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import ExtensionEngine from '../api/ExtensionEngine';
import TVFocusable from '../components/TVFocusable';

const DetailsScreen = ({ route, navigation }: any) => {
  const { animeId } = route.params;
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEpisodes();
  }, []);

  const loadEpisodes = async () => {
    try {
      const data = await ExtensionEngine.getEpisodes(animeId);
      setEpisodes(data);
    } catch (error) {
      console.error('Failed to load episodes:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderEpisode = ({ item }: any) => (
    <TVFocusable
      onPress={() => navigation.navigate('Player', { episodeId: item.episodeId })}
      style={styles.episodeCard}
    >
      <Text style={styles.episodeText}>Episode {item.episodeNumber}: {item.title}</Text>
    </TVFocusable>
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
      <Text style={styles.title}>Episodes</Text>
      <FlatList
        data={episodes}
        renderItem={renderEpisode}
        keyExtractor={(item) => item.episodeId}
        numColumns={3}
        columnWrapperStyle={styles.columnWrapper}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 40 },
  centered: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center' },
  title: { color: '#FFF', fontSize: 32, fontWeight: 'bold', marginBottom: 30 },
  episodeCard: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    padding: 20,
    margin: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  episodeText: { color: '#FFF', fontSize: 18, textAlign: 'center' },
  columnWrapper: { justifyContent: 'flex-start' },
});

export default DetailsScreen;
