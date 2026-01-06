import { View, Text, Button, TextInput,  } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { SlideInDown } from 'react-native-reanimated'

export default function Naw() {
    const router = useRouter()
    const [side,setSide] = useState(0)
    const [area, setArea] = useState(0)
    const [e, sete] = useState(0)

    function NewArea() {
        var result = side * e
        setArea(result)
    }

  return (
    <SafeAreaView style={{justifyContent: "center", display: "flex", width: "100%", backgroundColor: "gold", padding: 15, height: "100%"}}>
    <View style={{display: "flex", backgroundColor: "pink", padding: 25, borderRadius: 10, height: "50%", justifyContent: "center", gap: 10}}>
      <Text style={{textAlign: "center", fontWeight: "bold", fontSize: 20}}>หาค่ามวล</Text>
      <Text style={{textAlign: "center"}}>ความหนาแน่น :{side}, ปริมาตร{e}, มวล={area}</Text>
      <TextInput style={{borderWidth : 1, margin: 10}} placeholder='ความหนาแน่น' value={side.toString()} onChangeText={(e) => setSide(Number(e))}/>
      <TextInput style={{borderWidth : 1, margin: 10}} placeholder='ปริมาตร' value={e.toString()} onChangeText={(e) => sete(Number(e))}/>

      <Button color={"black"}title='คำนวน' onPress={() => NewArea()}/>
      <Button color={"black`"}title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
    </View>
    </SafeAreaView>
  
  )
}