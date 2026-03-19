import React, { useState } from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Collapsible from 'react-native-collapsible';
import LinearGradient from 'react-native-linear-gradient';
import ExerciseItem from './ExcersiceItem';

interface Exercise {
  name: string;
  reps: string;
  videoId: string;
  start?: number;
  end?: number;
}

interface Props {
  day: string;
  exercises: Exercise[];
}

const NestedExerciseItem: React.FC<Props> = ({ day, exercises }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <LinearGradient
      colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.6)']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <TouchableOpacity onPress={() => setIsActive(!isActive)}>
        <Text style={styles.title}>
          {day} {isActive ? '▲' : '▼'}
        </Text>
      </TouchableOpacity>

      <Collapsible collapsed={!isActive}>
        {exercises.map((exercise, index) => (
          <ExerciseItem
            key={index}
            name={exercise.name}
            reps={exercise.reps}
            videoId={exercise.videoId}
            start={exercise.start}
            end={exercise.end}
          />
        ))}
      </Collapsible>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    borderRadius: 10,
    padding: 10,
    borderColor: '#ffffffff',
    borderWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'left',
  },
});

export default NestedExerciseItem;
