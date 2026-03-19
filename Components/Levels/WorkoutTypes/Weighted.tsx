import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

// Define the navigation stack
type RootStackParamList = {
  Weighted: { level: 'Intermediate' | 'Advanced' };
  ThreeDaySplit: undefined;
  FiveSixDaySplit: undefined;
  SuperSet: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList, 'Weighted'>;
type RoutePropType = RouteProp<RootStackParamList, 'Weighted'>;

type Props = {
  navigation: NavigationProp;
  route: RoutePropType;
};

const WeightedScreen: React.FC<Props> = ({ navigation, route }) => {
  const { level } = route.params;

  return (
    <LinearGradient
      colors={['#000000', '#434343']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        {/* Three Day Split */}
        {level === 'Intermediate' && (
          <TouchableOpacity
            style={styles.blockWrapper}
            onPress={() => navigation.navigate('ThreeDaySplit')}
          >
              <LinearGradient
                colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.3)']}
                style={styles.block}
              >
                <Text style={styles.sectionTitle}>Three Day Split</Text>
                <Text style={styles.sectionDescription}>
                  A simple but effective routine, ideal for those who can train 3 times a week.
                  Focuses on full-body strength, progressive overload, and proper form.
                </Text>
              </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Five-Six Day Split */}
        {(level === 'Intermediate' || level === 'Advanced') && (
          <TouchableOpacity
            style={styles.blockWrapper}
            onPress={() => navigation.navigate('FiveSixDaySplit')}
          >
              <LinearGradient
                colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.3)']}
                style={styles.block}
              >
                <Text style={styles.sectionTitle}>Five-Six Day Split</Text>
                <Text style={styles.sectionDescription}>
                  A more advanced split that targets muscle groups separately for better growth.
                  Ideal for those who can commit to training 5-6 times per week.
                </Text>
              </LinearGradient>
          </TouchableOpacity>
        )}

        {/* SuperSet */}
        {level === 'Advanced' && (
          <TouchableOpacity
            style={styles.blockWrapper}
            onPress={() => navigation.navigate('SuperSet')}
          >
            <LinearGradient colors={['#1f1f1f', '#333']} style={styles.block}>
              <Text style={styles.sectionTitle}>🔥 SuperSet Program</Text>
              <Text style={styles.sectionDescription}>
                High-intensity supersets to maximize volume and endurance.
                Designed for advanced athletes aiming for muscle definition and power.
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
    justifyContent: 'space-evenly', // even vertical spacing
    alignItems: 'center',
  },
  blockWrapper: {
    width: '85%',
  },
  imageBackground: {
    height: 180,
    justifyContent: 'center',
  },
  block: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderColor: '#d1d1d1ff',
    borderWidth: 1,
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

export default WeightedScreen;
