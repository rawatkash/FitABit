import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

// Import Screens
import HomeScreen from './Components/HomeScreen';
import BeginnerScreen from './Components/Levels/BeginnerScreen';
import IntermediateScreen from './Components/Levels/IntermediateScreen';
import AdvancedScreen from './Components/Levels/AdvancedScreen';
import AbsoluteBeginnerScreen from './Components/Levels/Beginner/AbsoluteBeginnerScreen';
import EarlyBeginnerScreen from './Components/Levels/Beginner/EarlyBeginnerScreen';
import ThreeDaySplitScreen from './Components/Workouts/ThreedaySplit';
import FiveDaySplitScreen from './Components/Workouts/FiveDaySplit';
import CalisthenicsScreen from './Components/Levels/WorkoutTypes/Calisthenics';
import BasicCalisthenicsScreen from './Components/Workouts/BasicCalisthenics';
import IntermediateCalisthenics from './Components/Workouts/IntermediateCalisthenics';
import AdvancedCalisthenics from './Components/Workouts/AdvancedCalisthenics';
import WeightedScreen from './Components/Levels/WorkoutTypes/Weighted';
import BMICalculator from './Components/BMICalculator';
import CustomWorkout from './Components/CustomWorkout';
import Superset from './Components/Workouts/Superset';
import { MenuProvider } from 'react-native-popup-menu';
import About from './Components/About';

// Type definitions for param lists
type BeginnerStackParamList = {
  Beginner: undefined;
  AbsoluteBeginner: undefined;
  EarlyBeginner: undefined;
  FiveSixDaySplit: undefined;
};

type CalisthenicsStackParamList = {
  Calisthenics: { level: 'Beginner' | 'Intermediate' | 'Advanced' };
  BasicCalisthenics: undefined;
  IntermediateCalisthenics: undefined;
  AdvancedCalisthenics: undefined;
};

type WeightedStackParamList = {
  Weighted: { level: 'Intermediate' | 'Advanced' };
  ThreeDaySplit: undefined;
  FiveSixDaySplit: undefined;
  SuperSet: undefined;
};

type IntermediateStackParamList = {
  Intermediate: undefined;
  CalisthenicsStack: undefined;
  WeightedStack: undefined;
};

type AdvancedStackParamList = {
  Advanced: undefined;
  CalisthenicsStack: undefined;
  WeightedStack: undefined;
};

type MainStackParamList = {
  Home: undefined;
  Beginner: undefined;
  Intermediate: undefined;
  Advanced: undefined;
};

type DrawerParamList = {
  HOME: undefined;
  BMICalculator: undefined;
  'Custom Workout': undefined;
  About: undefined;
};

// Create Navigators
const Drawer = createDrawerNavigator<DrawerParamList>();
const Stack = createStackNavigator<MainStackParamList>();
const BeginnerStack = createStackNavigator<BeginnerStackParamList>();
const CalisthenicsStack = createStackNavigator<CalisthenicsStackParamList>();
const WeightedStack = createStackNavigator<WeightedStackParamList>();
const IntermediateStack = createStackNavigator<IntermediateStackParamList>();
const AdvanceStack = createStackNavigator<AdvancedStackParamList>();

// Beginner Stack Navigator
const BeginnerStackNavigator = () => (
  <BeginnerStack.Navigator screenOptions={{
    headerStyle: {
      backgroundColor: '#000',
    },
    headerTintColor: '#ffffff',
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 20,
    },
  }}>
    <BeginnerStack.Screen name="Beginner" component={BeginnerScreen} options={{ title: 'BEGINNER' }} />
    <BeginnerStack.Screen name="AbsoluteBeginner" component={AbsoluteBeginnerScreen} options={{ title: 'ABSOLUTE BEGINNER' }} />
    <BeginnerStack.Screen name="EarlyBeginner" component={EarlyBeginnerScreen} options={{ title: 'EARLY BEGINNER' }} />
    <BeginnerStack.Screen name="FiveSixDaySplit" component={FiveDaySplitScreen} options={{ title: 'FIVE-SIX DAY SPLIT' }} />
  </BeginnerStack.Navigator>
);

// Calisthenics Stack Navigator
const CalisthenicsStackNavigator = () => {
  return (
    <CalisthenicsStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
      }}
    >
      <CalisthenicsStack.Screen
        name="Calisthenics"
        component={CalisthenicsScreen}
        options={{ title: 'CALISTHENICS' }}
      />
      <CalisthenicsStack.Screen name="BasicCalisthenics" component={BasicCalisthenicsScreen} options={{ title: 'BASIC CALISTHENICS' }} />
      <CalisthenicsStack.Screen name="IntermediateCalisthenics" component={IntermediateCalisthenics} options={{ title: 'INTERMEDIATE CALISTHENICS' }} />
      <CalisthenicsStack.Screen name="AdvancedCalisthenics" component={AdvancedCalisthenics} options={{ title: 'ADVANCED CALISTHENICS' }} />
    </CalisthenicsStack.Navigator>
  );
};

// Weighted Stack Navigator
const WeightedStackNavigator = () => {
  return (
    <WeightedStack.Navigator screenOptions={{
      headerStyle: {
        backgroundColor: '#000',
      },
      headerTintColor: '#ffffff',
      headerTitleStyle: {
        fontWeight: 'bold',
        fontSize: 20,
      },
    }}>
      <WeightedStack.Screen name="Weighted" component={WeightedScreen} options={{ title: 'WEIGHTED' }} />
      <WeightedStack.Screen name="ThreeDaySplit" component={ThreeDaySplitScreen} options={{ title: '3-DAYS SPLIT' }} />
      <WeightedStack.Screen name="FiveSixDaySplit" component={FiveDaySplitScreen} options={{ title: '5-6 DAYS SPLIT' }} />
      <WeightedStack.Screen name="SuperSet" component={Superset} options={{ title: 'SUPERSET/HIIT' }} />
    </WeightedStack.Navigator>
  );
};

// Intermediate Stack Navigator
const IntermediateStackNavigator = () => (
  <IntermediateStack.Navigator screenOptions={{
    headerStyle: {
      backgroundColor: '#000',
    },
    headerTintColor: '#ffffff',
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 20,
    },
  }}>
    <IntermediateStack.Screen name="Intermediate" component={IntermediateScreen} options={{ title: 'INTERMEDIATE' }} />
    <IntermediateStack.Screen
      name="CalisthenicsStack"
      component={CalisthenicsStackNavigator}
      options={{ headerShown: false }}
    />
    <IntermediateStack.Screen
      name="WeightedStack"
      component={WeightedStackNavigator}
      options={{ headerShown: false }}
    />
  </IntermediateStack.Navigator>
);

// Advanced Stack Navigator
const AdvanceStackNavigator = () => (
  <AdvanceStack.Navigator screenOptions={{
    headerStyle: {
      backgroundColor: '#000',
    },
    headerTintColor: '#ffffff',
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 20,
    },
  }}>
    <AdvanceStack.Screen name="Advanced" component={AdvancedScreen} options={{ title: 'ADVANCED' }} />
    <AdvanceStack.Screen
      name="CalisthenicsStack"
      component={CalisthenicsStackNavigator}
      options={{ headerShown: false }}
    />
    <AdvanceStack.Screen
      name="WeightedStack"
      component={WeightedStackNavigator}
      options={{ headerShown: false }}
    />
  </AdvanceStack.Navigator>
);

// Stack for Nested Screens (Beginner, Intermediate, Advanced)
const StackNavigator = () => (
  <Stack.Navigator screenOptions={{
    headerStyle: {
      backgroundColor: '#000',
    },
    headerTintColor: '#ffffff',
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 20,
    },
  }}>
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Beginner" component={BeginnerStackNavigator} options={{ headerShown: false }} />
    <Stack.Screen name="Intermediate" component={IntermediateStackNavigator} options={{ headerShown: false }} />
    <Stack.Screen name="Advanced" component={AdvanceStackNavigator} options={{ headerShown: false }} />
  </Stack.Navigator>
);

// Drawer Navigator
const DrawerNavigator = () => (
  <Drawer.Navigator screenOptions={{
    drawerStyle: {
      backgroundColor: 'rgba(0,0,0,0.9)',
    },
    headerStyle: {
      backgroundColor: '#000',
    },
    headerTintColor: '#fff',
    drawerActiveTintColor: '#fff',
    drawerInactiveTintColor: '#ccc',
    drawerLabelStyle: {
      fontSize: 20,
    },
  }}>
    <Drawer.Screen name="HOME" component={StackNavigator} options={{ headerShown: false }} />
    <Drawer.Screen name="BMICalculator" component={BMICalculator} options={{ title: 'CALCULATE BMI' }} />
    <Drawer.Screen name="Custom Workout" component={CustomWorkout} options={{ title: 'CUSTOM WORKOUT' }} />
    <Drawer.Screen name="About" component={About} options={{ title: 'ABOUT' }} />
  </Drawer.Navigator>
);

// Main App
const App = () => {
  return (
    <MenuProvider>
      <NavigationContainer>
        <DrawerNavigator />
      </NavigationContainer>
    </MenuProvider>
  );
};

export default App;