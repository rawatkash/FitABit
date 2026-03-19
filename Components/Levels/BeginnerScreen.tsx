import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';

const { height } = Dimensions.get('window');

type RootStackParamList = {
  AbsoluteBeginner: undefined;
  EarlyBeginner: undefined;
  FiveSixDaySplit: undefined;
};

type Props = {
  navigation: StackNavigationProp<RootStackParamList>;
};

const BeginnerScreen: React.FC<Props> = ({ navigation }) => {
  const sections = [
    {
      title: 'Absolute Beginner (0–3 Months)',
      desc: 'Learn proper form, use machines, build consistency.',
      route: 'AbsoluteBeginner',
    },
    {
      title: 'Early Beginner (3–6 Months)',
      desc: 'Free weights, volume, and endurance work.',
      route: 'EarlyBeginner',
    },
    {
      title: 'Late Beginner (6–12 Months)',
      desc: 'Progressive overload, structure, heavier lifting.',
      route: 'FiveSixDaySplit',
    },
  ];

  return (
    <LinearGradient
      colors={['#000000', '#434343']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        {sections.map((section, index) => (
          <TouchableOpacity
            key={index}
            style={styles.touchable}
            onPress={() => navigation.navigate(section.route as keyof RootStackParamList)}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.1)']}
              style={styles.overlay}
            >
              <View style={styles.textWrapper}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Text style={styles.sectionText}>{section.desc}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  touchable: {
    flex: 1,
    height: height / 3,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  textWrapper: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#adadadff',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  sectionText: {
    fontSize: 16,
    color: '#ddd',
    marginTop: 8,
  },
});

export default BeginnerScreen;
