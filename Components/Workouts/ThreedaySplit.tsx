import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import NestedExerciseItem from '../Common/NestedExcersiceItem';
import LinearGradient from 'react-native-linear-gradient';
import { ThreeDaySplit } from '../Common/workouts';

const ThreeDaySplitScreen: React.FC = () => {

  return (
    <LinearGradient
          colors={['#000000', '#434343']} // black → dark gray
          style={{ flex: 1 }}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>🏋️ 3-Day Split Routine</Text>

        {ThreeDaySplit.map((day, index) => (
          <NestedExerciseItem
            key={index}
            day={day.day}
            exercises={day.exercises}
          />
        ))}
        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.section}
        >
          <Text style={styles.sectionText}>📅 Three-Day Split: Train on non-consecutive days like Mon/Wed/Fri or Tue/Thu/Sat for optimal recovery.</Text>
        </LinearGradient>
      </ScrollView>
    </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'left', marginBottom: 20, color: '#fff' },
  section: {
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  sectionText: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: -2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    zIndex: -1,
  },
});

export default ThreeDaySplitScreen;