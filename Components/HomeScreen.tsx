import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'react-native-linear-gradient';

const HomeScreen = ({ navigation }: any) => {
  return (
    <LinearGradient
      colors={['#000000', '#434343']} // black → dark gray
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
    <View style={{ flex: 1 }}>
      <View style={styles.overlay} />
      <TouchableOpacity
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        style={styles.menuButton}
      >
        <Icon name="menu" size={32} color="white" />
      </TouchableOpacity>

      <View style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionText} onPress={() => navigation.navigate('Beginner')}>
            BEGINNER
          </Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionText} onPress={() => navigation.navigate('Intermediate')}>
            INTERMEDIATE
          </Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionText} onPress={() => navigation.navigate('Advanced')}>
            ADVANCED
          </Text>
        </View>
      </View>
    </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: -2,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: -1,
  },
  menuButton: {
    position: 'absolute',
    top: 50, // Adjust this if needed
    left: 20,
    zIndex: 10,
    padding: 10, // Ensure touchable area is large enough
  },
  container: {
    flex: 1,
  },
  section: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  sectionText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 8,
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 3,
  },
});

export default HomeScreen;
