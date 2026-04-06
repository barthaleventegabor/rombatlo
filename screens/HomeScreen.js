/*
* File: HomeScreen.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Description: Calculates the area of a rhombus
* Group: Szoft II-N
* Date: 2026-04-06
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

import { Button, StyleSheet, Text, View } from 'react-native'

const HomeScreen = ({ navigation }) => {
  return (
    <View>
      <Text style={styles.title}>Rombusz területének számítására alkalmas alkalmazás</Text>
      <View style={styles.buttonBox}>
        <Button 
            title="Rombusz"
            onPress={() => navigation.navigate('Rhombus')}
        />
      </View>
      <View style={styles.buttonBox}>
        <Button 
            title="Névjegy"
            onPress={() => navigation.navigate('About')}
        />
      </View>


    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    buttonBox: {
        margin: 5,
    },
    title: {
      fontSize: 28,
      color: '#0178ff',
      textAlign: 'center',
    },
})