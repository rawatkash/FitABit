import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const IntermediateScreen = ({ navigation }: any) => {
  return (
    <LinearGradient
      colors={['#000000', '#434343']} // dark gradient background
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        {/* Calisthenics Section */}
        <TouchableOpacity
          onPress={() => navigation.navigate('CalisthenicsStack', {
            screen: 'Calisthenics',
            params: { level: 'Intermediate' }
          })}
        >
          <View style={styles.block}>
            <LinearGradient
              colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
              style={styles.overlay}
            >
              <Text style={styles.sectionTitle}>💪 Calisthenics (Body Weight)</Text>
              <Text style={styles.sectionDescription}>
                A simple but effective routine, ideal for training 3 times a week. Focus on form and strength.
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>

        {/* Weighted Section */}
        <TouchableOpacity
          onPress={() => navigation.navigate('WeightedStack', {
            screen: 'Weighted',
            params: { level: 'Intermediate' }
          })}
        >
          <View style={styles.block}>
            <LinearGradient
              colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
              style={styles.overlay}
            >
              <Text style={styles.sectionTitle}>🏋️ Weighted Exercises</Text>
              <Text style={styles.sectionDescription}>
                A 5-6 day split targeting muscle groups for better growth and volume.
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  block: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderColor: '#d1d1d1ff',
    borderWidth: 1,
    marginHorizontal: 30,
    overflow: 'hidden',
  },
  overlay: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 30,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  sectionDescription: {
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
  },
});

export default IntermediateScreen;