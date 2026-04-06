/*
* File: CustomButton.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Description: Calculates the area of a rhombus
* Group: Szoft II-N
* Date: 2026-04-06
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

import { StyleSheet, Text, TouchableHighlight, View } from 'react-native'

const CustomButton = ({onPress, title}) => {
  return (
    <TouchableHighlight
        style={styles.button}
        onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </TouchableHighlight>
  )
}

export default CustomButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#006effb2',
        marginTop: 5,
        padding: 5,
        borderRadius: 5,
        boxShadow: '5px 5px 5px navy'
    },
    title: {
        fontSize: 24,
        color: 'white',
        textAlign: 'center',
        fontWeight: 'bold',
    },
})