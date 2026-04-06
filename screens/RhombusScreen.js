/*
* File: RhombusScreen.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Description: Calculates the area of a rhombus
* Group: Szoft II-N
* Date: 2026-04-06
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/


import { Button, StyleSheet, Text, View } from 'react-native'
import { useState } from 'react'
import Input from '../components/Input'
import CustomButton from '../components/CustomButton'
import { calcArea } from '../utils/rhombus'
import React from 'react'

const RhombusScreen = ({navigation}) => {
    const [diagonal1, setDiagonal1] = useState()
    const [diagonal2, setDiagonal2] = useState()
    const [area, setArea] = useState()

    function startCalc() {
        console.log('Számítás...')    
        const result = calcArea(
        Number(diagonal1), Number(diagonal2)
        )
        setArea(result.toFixed(2))
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Rombusz területének számítása</Text>   
            <Input 
                title="e átló"
                onChangeText={diagonal1 => setDiagonal1(diagonal1)}
            />
            <Input 
                title="f átló"
                onChangeText={diagonal2 => setDiagonal2(diagonal2)}
            />            
            <CustomButton 
                title="Számít"
                onPress={() => startCalc()}
            />

            <Input 
                title="Terület"        
                value={area}
            />
        </View>
    )
}

export default RhombusScreen

const styles = StyleSheet.create({
    container: {
    margin: 15,
    padding: 15,
    backgroundColor: '#0167ff57',
    borderRadius: 3,
  },
  title: {
    fontSize: 32,
    color: 'navy',
  },
})