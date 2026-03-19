import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Collapsible from 'react-native-collapsible';
import YoutubePlayer from 'react-native-youtube-iframe';
import LinearGradient from 'react-native-linear-gradient';

interface ExerciseItemProps {
  name: string;
  reps: string;
  videoId: string;
  start?: number;
  end?: number;
}

const ExerciseItem: React.FC<ExerciseItemProps> = ({ name, reps, videoId, start = 0, end }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <LinearGradient
      colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
      style={styles.exerciseContainer}
    >
      <TouchableOpacity onPress={() => setExpanded(!expanded)}>
        <View style={styles.exerciseHeader}>
          <Image
            source={{ uri: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` }}
            style={styles.thumbnailSmall}
          />
          <View style={styles.exerciseDesc}>
            <Text style={styles.exerciseTitle}>{name} ({reps}) </Text>
            <Text style={styles.exerciseDropdown}>{expanded ? '▲' : '▼'}</Text>
          </View>
        </View>
      </TouchableOpacity>

      <Collapsible collapsed={!expanded}>
        <View style={styles.videoContainer}>
          <YoutubePlayer
            height={200}
            play={true}
            videoId={videoId}
            forceAndroidAutoplay={false}
            initialPlayerParams={{
              start,
              end,
              loop: true,
            }}
          />
        </View>
      </Collapsible>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  exerciseContainer: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginBottom: 10,
    marginTop: 10,
    borderRadius: 8,
    borderColor: '#fff',
    borderWidth: 1,
  },
  exerciseHeader: {
    flexDirection: 'row',
    gap: 10,
  },
  exerciseTitle: {
    flexDirection: 'column',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'left',
    flex: 1,
    color: '#fff',
  },
  thumbnailSmall: {
    width: 80,
    height: 60,
    borderRadius: 5,
    marginLeft: 10,
  },
  videoContainer: {
    marginTop: 5,
    padding: 10,
    backgroundColor: '#dfe6e9',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 5,
  },
  exerciseDesc: {
    flexDirection: 'column',
    flex: 1,
  },
  exerciseDropdown: {
    color: '#fff',
    fontSize: 26,
  }
});

export default ExerciseItem;
