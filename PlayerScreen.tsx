import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, BackHandler, TVEventHandler, Text } from 'react-native';
import Video from 'react-native-video';
import ExtensionEngine from '../api/ExtensionEngine';

const PlayerScreen = ({ route, navigation }: any) => {
  const { episodeId } = route.params;
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<Video>(null);
  const tvEventHandler = useRef<TVEventHandler>(new TVEventHandler());

  useEffect(() => {
    loadStream();
    setupTVRemote();
    return () => {
      tvEventHandler.current.enable(this, () => {});
    };
  }, []);

  const loadStream = async () => {
    try {
      const data = await ExtensionEngine.getStream(episodeId);
      setStreamUrl(data.video_url);
    } catch (error) {
      console.error('Failed to load stream:', error);
    } finally {
      setLoading(false);
    }
  };

  const setupTVRemote = () => {
    tvEventHandler.current.enable(this, (cmp, evt) => {
      if (evt && evt.eventType === 'playPause') {
        setPaused(!paused);
      } else if (evt && evt.eventType === 'rewind') {
        videoRef.current?.seek(Math.max(0, (videoRef.current as any).currentTime - 10));
      } else if (evt && evt.eventType === 'fastForward') {
        videoRef.current?.seek((videoRef.current as any).currentTime + 10);
      } else if (evt && evt.eventType === 'back') {
        navigation.goBack();
      }
    });
  };

  if (loading) {
    return <View style={styles.container}><Text style={styles.text}>Loading Stream...</Text></View>;
  }

  return (
    <View style={styles.container}>
      {streamUrl && (
        <Video
          ref={videoRef}
          source={{ uri: streamUrl }}
          style={styles.video}
          controls={true}
          paused={paused}
          resizeMode="contain"
          onEnd={() => navigation.goBack()}
          onError={(e) => console.error('Video Error:', e)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  video: { width: '100%', height: '100%' },
  text: { color: '#FFF', fontSize: 20 },
});

export default PlayerScreen;
