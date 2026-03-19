import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const AdvancedScreen = ({ navigation }: any) => {
  return (
    <LinearGradient
      colors={['#000000', '#434343']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        {/* Calisthenics Section */}
        <TouchableOpacity
          style={styles.blockWrapper}
          onPress={() => navigation.navigate('CalisthenicsStack', {
            screen: 'Calisthenics',
            params: { level: 'Advanced' }
          })}
        >
          <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.block}>
            <Text style={styles.sectionTitle}>💪 Calisthenics (Body Weight)</Text>
            <Text style={styles.sectionDescription}>
              A simple but effective routine, ideal for those who can train 3 times a week.
              Focuses on full-body strength, progressive overload, and proper form.
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Weighted Section */}
        <TouchableOpacity
          style={styles.blockWrapper}
          onPress={() => navigation.navigate('WeightedStack', {
            screen: 'Weighted',
            params: { level: 'Advanced' }
          })}
        >
          <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.block}>
            <Text style={styles.sectionTitle}>🏋️ Weighted Exercises</Text>
            <Text style={styles.sectionDescription}>
              A more advanced split that targets muscle groups separately for better growth.
              Ideal for those who can commit to training 5-6 times per week.
            </Text>
          </LinearGradient>
        </TouchableOpacity>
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

export default AdvancedScreen;