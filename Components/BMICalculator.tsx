import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState('');

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;

    if (!w || !h) return;

    const bmiValue = w / (h * h);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setStatus('Underweight');
    else if (bmiValue < 24.9) setStatus('Normal');
    else if (bmiValue < 29.9) setStatus('Overweight');
    else setStatus('Obese');
  };

  return (
    <LinearGradient
              colors={['#000000', '#434343']} // black → dark gray
              style={styles.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
      <View style={styles.container}>
        <Text style={styles.heading}>CHECK YOUR BODY MASS INDEX</Text>
        <TextInput
          style={styles.input}
          placeholder="Weight (kg)"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
          placeholderTextColor="#fff"
        />
        <TextInput
          style={styles.input}
          placeholder="Height (cm)"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
          placeholderTextColor="#fff"
        />
        <LinearGradient colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.6)']} style={{marginTop: 20}}>
        <TouchableOpacity style={styles.button} onPress={calculateBMI}>
          <Text style={styles.buttonText}>CALCULATE BMI</Text>
        </TouchableOpacity>
        </LinearGradient>
        {bmi && (
          <View style={styles.result}>
            <Text style={styles.resultText}>Your BMI is {bmi.toFixed(2)}</Text>
            <Text style={styles.resultText}>Status: {status}</Text>
          </View>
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
    padding: 20,
    marginTop: 60,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#fcfcfcff',
    padding: 15,
    marginBottom: 15,
    borderRadius: 5,
    backgroundColor: 'rgba(0,0,0,0.5)',
    fontSize: 20,
    color: '#fff',
  },
  result: {
    marginTop: 20,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 20,
    color: '#fff',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#fcfcfcff',
  },
  buttonText: {
    fontSize: 20, // 👈 Change this to control font size
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default BMICalculator;
