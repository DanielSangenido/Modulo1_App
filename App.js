import * as React from 'react';
 import { View, Text } from 'react-native';
 import { NavigationContainer } from '@react-navigation/native';
 import { createStackNavigator } from '@react-navigation/stack';

 import HomeScreen from './screens/home';
 import AboutScreen from './screens/about';

 const Stack = createStackNavigator();

 export default function App() {
     return (
     <NavigationContainer>
         <Stack.Navigator initialRouteName='Home'>
            <Stack.Screen 
                name='Home' 
                options={{title: "Tela Principal" }} 
                component={HomeScreen} 
            />
            <Stack.Screen 
                name='About' 
                options={{title: "Sobre" }}
                component={AboutScreen} 
            />
         </Stack.Navigator>
     </NavigationContainer>
     );
 }
 



