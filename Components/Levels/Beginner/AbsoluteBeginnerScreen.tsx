import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ExerciseItem from '../../Common/ExcersiceItem';
import { AbsoluteBeginner } from '../../Common/workouts';

const AbsoluteBeginnerScreen: React.FC = () => {

  return (
    <LinearGradient
              colors={['#000000', '#434343']} // black → dark gray
              style={{ flex: 1 }}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
    <View style={{ flex: 1 }}>
      {/* Rotated Background Image */}
      {/* Light Black Overlay */}
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Absolute Beginner Workout Plan</Text>

        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.section}>
          <Text style={styles.sectionTitle}>🏋️ Full-Body Workout (2-3x per week)</Text>
          <Text style={styles.sectionText}>Focus on form, machines, and consistency.</Text>
        </LinearGradient>

        {AbsoluteBeginner.map((exercise, index) => (
          <ExerciseItem
            key={index}
            name={exercise.name}
            reps={exercise.reps}
            videoId={exercise.videoId}
          />
        ))}

        <View style={styles.section}>
          <Text style={styles.sectionText}>🏆 Progression: Increase reps & weights as strength improves.</Text>
        </View>
      </ScrollView>
    </View>
    </LinearGradient>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  backgroundImage: {
    position: 'absolute',
    width: height,
    height: width,
    transform: [{ rotate: '90deg' }],
    top: (height - width) / 2,
    left: -(height - width) / 2,
    zIndex: -2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
    zIndex: -1,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#fff',
  },
  section: {
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff',
  },
  sectionText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#fff',
  },
  exercise: {
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 8,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownArrow: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  exerciseDetails: {
    paddingTop: 10,
  },
  exerciseText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  exerciseDescription: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
  },
  videoPlaceholder: {
    fontSize: 14,
    color: '#fff',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default AbsoluteBeginnerScreen;
