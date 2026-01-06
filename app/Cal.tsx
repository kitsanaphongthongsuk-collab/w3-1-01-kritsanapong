import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { SlideInDown } from 'react-native-reanimated'

export default function Cal() {
    const router = useRouter()
    const [side,setSide] = useState(0)
    const [area, setArea] = useState(0)

    function CalArea() {
        var result = side * side
        setArea(result)
    }

  return (
    <SafeAreaView>
    <View>
      <Text>คำนวนพื้นที่สี่เหลี่ยมจตุรัส</Text>
      <Text>ขนาดของด้าน {side}, ขนาดของด้าน {area}</Text>
      <TextInput
      style={{borderWidth : 1}}
      placeholder='กรอกขนาดของด้าน'
      value={side.toString()}
      onChangeText={(e) => setSide(Number(e))}/>

      <Button title='คำนวน' onPress={() => CalArea()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
    </View>
    </SafeAreaView>
  )
}