import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useReducer } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'

export default function App() {

const router = useRouter()

  return (
    <SafeAreaView style={{justifyContent: 'center', display: "flex", width: "100%", height: "100%", padding: 20, backgroundColor: 'lightblue'}}>
    <View style={{display: "flex", backgroundColor: "white", padding: 25, borderRadius: 10, height: "30%", justifyContent: 'center', gap: 10, marginBottom: 15}}>
      <Text style={{textAlign: 'center', marginBlock: 30, fontSize: 30, fontWeight: "bold"}}>New</Text>
      <Button color={"black"}title='มวล' onPress={() => router.navigate("/new")}/>
      <Button color={"pink"}title='คำนวนพื้นที่' onPress={() => router.navigate("/Cal")}/>
    </View>
</SafeAreaView>
  )
}