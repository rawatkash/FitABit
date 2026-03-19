import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface Exercise {
  id: string;
  name: string;
  sets: string;
  reps: string;
}

interface WorkoutGroup {
  title: string;
  exercises: Exercise[];
  expanded: boolean;
}

interface Props {
  group: WorkoutGroup;
  onToggle: (title: string) => void;
  onAdd: (title: string) => void;
  onEditWorkoutTitle: (oldTitle: string) => void; // 👈 edit workout name
  onEditExercise: (groupTitle: string, exercise: Exercise) => void; // 👈 edit exercise
  onDeleteExercise: (groupTitle: string, id: string) => void;
  onDeleteGroup: (title: string) => void;
}

const CustomWorkoutItem: React.FC<Props> = ({
  group,
  onToggle,
  onAdd,
  onEditWorkoutTitle,
  onEditExercise,
  onDeleteExercise,
  onDeleteGroup,
}) => {
  // confirm before deleting entire workout
  const confirmDelete = () => {
    Alert.alert(
      'Delete Workout',
      `Are you sure you want to delete "${group.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDeleteGroup(group.title),
        },
      ]
    );
  };

  return (
    <LinearGradient
      colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
      style={styles.groupContainer}
    >
      {/* HEADER */}
      <View style={styles.groupHeader}>
        <TouchableOpacity onPress={() => onToggle(group.title)} style={{ flex: 1 }}>
          <Text style={styles.groupTitle}>{group.title}</Text>
        </TouchableOpacity>

        {/* Edit workout name */}
        <TouchableOpacity onPress={() => onEditWorkoutTitle(group.title)}>
          <Text style={styles.editWorkoutText}>✏️</Text>
        </TouchableOpacity>
      </View>

      {/* BODY */}
      {group.expanded && (
        <>
          {group.exercises.map((exercise) => (
            <View key={exercise.id} style={styles.exerciseRow}>
              <Text style={styles.exerciseText}>
                {exercise.name} - {exercise.sets} sets x {exercise.reps} reps
              </Text>

              <View style={styles.actionButtons}>
                {/* Edit exercise */}
                <TouchableOpacity
                  onPress={() => onEditExercise(group.title, exercise)}
                >
                  <Text style={styles.editText}>✏️</Text>
                </TouchableOpacity>

                {/* Delete exercise */}
                <TouchableOpacity
                  onPress={() => onDeleteExercise(group.title, exercise.id)}
                >
                  <Text style={styles.deleteText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {/* Add Exercise */}
          <TouchableOpacity onPress={() => onAdd(group.title)}>
            <LinearGradient
              colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>+ Add Exercise</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Delete Workout */}
          <TouchableOpacity onPress={confirmDelete} style={styles.deleteGroupButton}>
            <Text style={styles.deleteGroupText}>Delete Workout</Text>
          </TouchableOpacity>
        </>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  groupContainer: {
    marginBottom: 20,
    padding: 14,
    marginTop: 20,
    borderColor: '#ffffffff',
    borderWidth: 1,
    borderRadius: 15,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 6,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  editWorkoutText: {
    fontSize: 18,
    color: '#fff',
    marginLeft: 10,
  },
  exerciseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingLeft: 4,
  },
  exerciseText: {
    fontSize: 18,
    color: '#fff',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    fontSize: 16,
    color: '#fff',
    marginRight: 10,
  },
  deleteText: {
    fontSize: 16,
    color: '#ff6b6b',
  },
  gradientButton: {
    marginTop: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  deleteGroupButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  deleteGroupText: {
    color: 'red',
    textDecorationLine: 'underline',
    fontSize: 18,
  },
});

export default CustomWorkoutItem;
