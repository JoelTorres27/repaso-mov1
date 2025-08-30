import { Button, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function HomeScreen( {navigation} ) {
  return (
    <ImageBackground 
      style={styles.fondo}
      source={{ uri: "https://4kwallpapers.com/images/walls/thumbs_3t/23526.png" }}
    >
      <Text>HomeScreen</Text>
      <Button title="Ir a Juegos" onPress={() => navigation.navigate('Tab')} />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
})