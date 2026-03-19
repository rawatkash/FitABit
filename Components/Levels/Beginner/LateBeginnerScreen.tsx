import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

// Define navigation stack
type RootStackParamList = {
  LateBeginner: undefined;
  ThreeDaySplit: undefined;
  FiveSixDaySplit: undefined;
};

type NavigationProp = StackNavigationProp<RootStackParamList, 'LateBeginner'>;
type RoutePropType = RouteProp<RootStackParamList, 'LateBeginner'>;

type Props = {
  navigation: NavigationProp;
  route: RoutePropType;
};

const LateBeginnerScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#000000', '#434343']} // black → dark gray
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate('ThreeDaySplit')}>
          <View style={styles.backdrop}>
            <LinearGradient
              colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
              style={styles.overlay}
            >
              <Text style={styles.sectionTitle}>Three Day Split</Text>
              <Text style={styles.sectionDescription}>
                A simple but effective routine, ideal for those who can train 3 times a week. Focuses on full-body strength, progressive overload, and proper form.
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('FiveSixDaySplit')}>
          <View style={styles.backdrop}>
            <LinearGradient
              colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
              style={styles.overlay}
            >
              <Text style={styles.sectionTitle}>Five-Six Day Split</Text>
              <Text style={styles.sectionDescription}>
                A more advanced split that targets muscle groups separately for better growth. Ideal for those who can commit to training 5-6 times per week.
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
    justifyContent: 'space-evenly', // evenly distribute in center
    alignItems: 'center',           // horizontally centered
  },
  backdrop: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderColor: '#d1d1d1ff',
    borderWidth: 1,
    width: '85%',
    height: 180,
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

export default LateBeginnerScreen;
