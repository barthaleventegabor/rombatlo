/*
* File: Input.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Description: Calculates the area of a rhombus
* Group: Szoft II-N
* Date: 2026-04-06
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

import { 
  StyleSheet, 
  Text, 
  TextInput, 
  View 
} from 'react-native'

const Input = ({title, onChangeText, value}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TextInput 
        style={styles.input}
        title={title}
        onChangeText={onChangeText}
        value={value}
      />
    </View>
  )
}

export default Input

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    color: 'navy',
  },
  input: {
    borderColor: 'blue',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: 'white',
    fontSize: 24,
  }
})