import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { IntermediateCalisthenicsWorkout } from '../Common/workouts';
import NestedExerciseItem from '../Common/NestedExcersiceItem';
import { LinearGradient } from 'react-native-linear-gradient';

const IntermediateCalisthenics: React.FC = () => {

  return (
    <LinearGradient
              colors={['#000000', '#434343']} // black → dark gray
              style={{flex: 1}}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
    <View style={{ flex: 1 }}>
      <View style={styles.overlay} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Intermediate Calisthenics Routine 💪 </Text>

        {IntermediateCalisthenicsWorkout.map((day, index) => (
          <NestedExerciseItem
            key={index}
            day={day.day}
            exercises={day.exercises}
          />
        ))}
      </ScrollView>
    </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'left', marginBottom: 20, color: '#fff' },

  section: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
  },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'left' },

  exercise: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
  },
  exerciseTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'left' },

  videoContainer: {
    marginTop: 5,
    padding: 10,
    backgroundColor: '#dfe6e9',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 5,
  },
  videoText: { textAlign: 'left', fontSize: 14, color: '#2d3436' },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: -2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
    zIndex: -1,
  },
});

export default IntermediateCalisthenics;
