import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomWorkoutItem from './Common/CustomWorkoutItem';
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

const STORAGE_KEY = 'CUSTOM_WORKOUTS';

const CustomWorkout = () => {
  const [groups, setGroups] = useState<WorkoutGroup[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [addToTitle, setAddToTitle] = useState<string | null>(null);

  const [workoutName, setWorkoutName] = useState('');
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');

  const [editingExercise, setEditingExercise] = useState<{
    groupTitle: string;
    id: string;
  } | null>(null);

  const [editingWorkoutTitle, setEditingWorkoutTitle] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) {
        try {
          const parsed = JSON.parse(json);
          setGroups(parsed);
        } catch (e) {
          console.warn('Failed to parse saved workouts', e);
        }
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
  }, [groups]);

  // Open modal to create/edit exercise or workout
  const openModal = (groupTitle: string | null = null, exercise?: Exercise) => {
    if (exercise && groupTitle) {
      // Editing existing exercise
      setEditingExercise({ groupTitle, id: exercise.id });
      setExerciseName(exercise.name);
      setSets(exercise.sets);
      setReps(exercise.reps);
      setWorkoutName(groupTitle);
      setAddToTitle(groupTitle);
    } else {
      // Adding new exercise or new workout
      setEditingExercise(null);
      setAddToTitle(groupTitle);
      setWorkoutName(groupTitle ?? '');
      setExerciseName('');
      setSets('');
      setReps('');
    }
    setModalVisible(true);
  };

  // Add or Edit Exercise
  const addOrEditExercise = () => {
    if (!exerciseName || !sets || !reps) return;

    const newExercise: Exercise = {
      id: editingExercise ? editingExercise.id : Date.now().toString(),
      name: exerciseName,
      sets,
      reps,
    };

    const title = addToTitle || workoutName;
    const groupIndex = groups.findIndex((g) => g.title === title);

    if (groupIndex !== -1) {
      const updated = [...groups];
      if (editingExercise) {
        updated[groupIndex].exercises = updated[groupIndex].exercises.map((ex) =>
          ex.id === editingExercise.id ? newExercise : ex
        );
      } else {
        updated[groupIndex].exercises.push(newExercise);
      }
      setGroups(updated);
    } else {
      setGroups([
        ...groups,
        { title, exercises: [newExercise], expanded: true },
      ]);
    }

    resetModal();
  };

  // Edit workout title
  const editWorkoutTitle = (oldTitle: string) => {
    setEditingWorkoutTitle(oldTitle);
    setWorkoutName(oldTitle);
    setExerciseName('');
    setSets('');
    setReps('');
    setModalVisible(true);
  };

  const saveEditedWorkoutTitle = () => {
    if (!workoutName.trim()) return;
    const updated = groups.map((g) =>
      g.title === editingWorkoutTitle ? { ...g, title: workoutName } : g
    );
    setGroups(updated);
    resetModal();
  };

  // Reset and close modal
  const resetModal = () => {
    setWorkoutName('');
    setExerciseName('');
    setSets('');
    setReps('');
    setAddToTitle(null);
    setEditingExercise(null);
    setEditingWorkoutTitle(null);
    setModalVisible(false);
  };

  // Toggle expand/collapse
  const toggleGroup = (title: string) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.title === title ? { ...g, expanded: !g.expanded } : g
      )
    );
  };

  // Delete exercise
  const deleteExercise = (groupTitle: string, id: string) => {
    Alert.alert(
      'Delete Excercise',
      `Are you sure you want to delete "${groupTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            setGroups((prev) =>
              prev.map((g) =>
                g.title === groupTitle
                  ? { ...g, exercises: g.exercises.filter((ex) => ex.id !== id) }
                  : g
              )
            )
        },
      ]
    );
  };

  // Delete workout (with confirmation)
  const deleteGroup = (title: string) => {
    Alert.alert(
      'Delete Workout',
      `Are you sure you want to delete "${title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            setGroups((prev) => prev.filter((g) => g.title !== title)),
        },
      ]
    );
  };

  return (
    <LinearGradient colors={['#000000', '#434343']} style={styles.gradient}>
      <View style={styles.inner}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity onPress={() => openModal(null)} style={styles.createButton}>
            <Text style={styles.buttonText}>CREATE NEW WORKOUT</Text>
          </TouchableOpacity>

          {groups.map((group) => (
            <CustomWorkoutItem
              key={group.title}
              group={group}
              onToggle={toggleGroup}
              onAdd={(title) => openModal(title)} // Add exercise
              onEditWorkoutTitle={editWorkoutTitle} // Edit workout name
              onEditExercise={(groupTitle, exercise) => openModal(groupTitle, exercise)} // Edit exercise
              onDeleteExercise={deleteExercise}
              onDeleteGroup={deleteGroup}
            />
          ))}
        </ScrollView>

        {/* Modal */}
        {modalVisible && (
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>
                {editingWorkoutTitle
                  ? 'Edit Workout Name'
                  : editingExercise
                    ? `Edit Exercise in "${workoutName}"`
                    : addToTitle
                      ? `Add to "${addToTitle}"`
                      : 'Create Workout'}
              </Text>

              {/* Workout Name Input */}
              {(!addToTitle || editingWorkoutTitle) && (
                <TextInput
                  style={styles.input}
                  placeholder="Workout Title"
                  value={workoutName}
                  onChangeText={setWorkoutName}
                />
              )}

              {/* Exercise Fields */}
              {!editingWorkoutTitle && (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="Exercise Name"
                    value={exerciseName}
                    onChangeText={setExerciseName}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Sets"
                    value={sets}
                    onChangeText={setSets}
                    keyboardType="numeric"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Reps"
                    value={reps}
                    onChangeText={setReps}
                    keyboardType="numeric"
                  />
                </>
              )}

              <View style={styles.modalButtons}>
                <Button
                  title={
                    editingWorkoutTitle
                      ? 'Save Title'
                      : editingExercise
                        ? 'Update'
                        : 'Save'
                  }
                  onPress={
                    editingWorkoutTitle ? saveEditedWorkoutTitle : addOrEditExercise
                  }
                />
                <Button title="Cancel" color="red" onPress={resetModal} />
              </View>
            </View>
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  inner: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 50 },
  createButton: {
    backgroundColor: '#1F2937',
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fff',
    marginBottom: 20,
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 18 },
  modalOverlay: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingBottom: 20,
    zIndex: 20,
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 10,
    padding: 16,
    marginTop: 10,
    elevation: 6,
  },
  modalTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 6 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-around' },
});

export default CustomWorkout;
