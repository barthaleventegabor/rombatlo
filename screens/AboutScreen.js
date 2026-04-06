/*
* File: AboutScreen.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Description: Calculates the area of a rhombus
* Group: Szoft II-N
* Date: 2026-04-06
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AboutScreen = ({ navigation }) => {
  return (
    <View>
      <Text style={styles.title}>Szerző: Bartha Levente Gábor</Text>
      <Text style={styles.title}>Csoport: II-N</Text>
      <Text style={styles.title}>Készült: 2026-04-06</Text>
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    textAlign: 'center',
    color: '#0178ff',
  },
})
