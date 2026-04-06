/*
* File: RouteStack.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Description: Calculates the area of a rhombus
* Group: Szoft II-N
* Date: 2026-04-06
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from './screens/HomeScreen'
import AboutScreen from './screens/AboutScreen'
import RhombusScreen from './screens/RhombusScreen'

const Stack = createNativeStackNavigator()

const RouteStack = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Rhombus" component={RhombusScreen} />
    </Stack.Navigator>
  )
}

export default RouteStack
