import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { CalisthenicsStackParamList } from '../../../App'; // adjust path if App.tsx is elsewhere

type Props = StackScreenProps<CalisthenicsStackParamList, 'Calisthenics'>;

const CalisthenicsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { level } = route.params;

  return (
    <LinearGradient
      colors={['#000000', '#434343']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        {level === 'Intermediate' && (
          <TouchableOpacity
            style={styles.blockWrapper}
            onPress={() => navigation.navigate('BasicCalisthenics')}
          >
            <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.block}>
              <Text style={styles.sectionTitle}>Basic Calisthenics</Text>
              <Text style={styles.sectionDescription}>
                A simple but effective routine for training 3x/week. Focuses on full-body strength.
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {(level === 'Intermediate' || level === 'Advanced') && (
          <TouchableOpacity
            style={styles.blockWrapper}
            onPress={() => navigation.navigate('IntermediateCalisthenics')}
          >
            <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.block}>
              <Text style={styles.sectionTitle}>Intermediate Calisthenics</Text>
              <Text style={styles.sectionDescription}>
                A split that targets muscle groups separately. Ideal for 5-6 sessions/week.
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {level === 'Advanced' && (
          <TouchableOpacity
            style={styles.blockWrapper}
            onPress={() => navigation.navigate('AdvancedCalisthenics')}
          >
            <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.block}>
              <Text style={styles.sectionTitle}>Advanced Calisthenics</Text>
              <Text style={styles.sectionDescription}>
                Advanced skills, heavy volume, and high intensity for elite progression.
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-evenly', // evenly spaced vertically
    alignItems: 'center',
  },
  blockWrapper: {
    width: '85%',
  },
  block: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderColor: '#d1d1d1ff',
    borderWidth: 1,
    height: 180,
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 15,
    color: '#ccc',
    textAlign: 'center',
  },
});

export default CalisthenicsScreen;
