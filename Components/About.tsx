import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Linking,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const socials = [
  { name: 'instagram', url: 'https://instagram.com/yourprofile' },
  { name: 'youtube', url: 'https://youtube.com/@yourchannel' },
  { name: 'twitter', url: 'https://twitter.com/yourprofile' },
  { name: 'facebook', url: 'https://facebook.com/yourprofile' },
  { name: 'envelope', url: 'mailto:yourgmail@gmail.com' }, // Gmail link
];

const About = () => {
  const handlePress = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert("Can't open this link", url);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>About This App</Text>

      <Text style={styles.description}>
        This app is designed to help you stay fit, track your workouts, and stay motivated with expert routines.
        Built for beginners and pros alike — let's get stronger together!
      </Text>

      <Text style={styles.followText}>Connect with us:</Text>

      <View style={styles.socialContainer}>
        {socials.map((social) => (
          <TouchableOpacity
            key={social.name}
            onPress={() => handlePress(social.url)}
            style={styles.iconButton}
          >
            <Icon name={social.name} size={28} color="#fff" />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#121212',
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#fff',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#ccc',
    marginBottom: 24,
    lineHeight: 22,
  },
  followText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#fff',
  },
  socialContainer: {
    flexDirection: 'row',
    gap: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  iconButton: {
    marginHorizontal: 10,
    marginVertical: 8,
  },
});

export default About;
