import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import ExerciseItem from '../../Common/ExcersiceItem';
import LinearGradient from 'react-native-linear-gradient';
import { EarlyBeginner } from '../../Common/workouts';

const EarlyBeginnerScreen: React.FC = () => {

  return (
    <LinearGradient
      colors={['#000000', '#434343']} // black → dark gray
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={{ flex: 1 }}>

        <View style={styles.overlay} />

        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Early Beginner Workout Plan</Text>

          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.section}>
            <Text style={styles.sectionTitle}>🏋️ Full-Body Workout (3x per week)</Text>
            <Text style={styles.sectionText}>Introduction to weights and progressive overload.</Text>
          </LinearGradient>

          {EarlyBeginner.map((exercise, index) => (
            <ExerciseItem
              key={index}
              name={exercise.name}
              reps={exercise.reps}
              videoId={exercise.videoId}
            />
          ))}

          <View style={styles.section}>
            <Text style={styles.sectionText}>🏆 Progression: Increase weights gradually & focus on form.</Text>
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
  },
  overlay: {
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
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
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
    textAlign: 'center',
    color: '#fff',
  },
  sectionText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#fff',
  },
  exercise: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownArrow: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#777',
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  exerciseDetails: {
    paddingTop: 10,
  },
  exerciseText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  exerciseDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  videoPlaceholder: {
    fontSize: 14,
    color: '#888',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default EarlyBeginnerScreen;
