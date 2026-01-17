import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";

export default function Home(){
    const [text, setText] = useState("")
    const [fruit, setFruit]= useState("")
 
    useEffect(() => {
        loadFruit()
    }, [])

    async function saveFruit(){
       await AsyncStorage.setItem("fruit", text)
       setFruit(text)
       setText("")
    }

    async function loadFruit(){
        const data = await AsyncStorage.getItem("fruit")
        if(data != "" && data != null){
            setFruit(data.toString())
        }
    }

    async function removeFruit() {
        await AsyncStorage.removeItem("fruit")
        setFruit("")
    }

    return(
        <View style={myStyle.container}>

            {/* ส่วนแสดงผล: ปรับขนาดตัวอักษรให้ใหญ่ขึ้น */}
            <Text style={myStyle.title}>Fruit : {fruit}</Text>

            {/* ช่องกรอกข้อความ: เพิ่มระยะห่างภายในและขอบมน */}
            <TextInput 
                style={myStyle.input} 
                value={text} 
                onChangeText={setText} 
                placeholder="พิมพ์ชื่อผลไม้..."
            />

            {/* ปุ่มบันทึก: เพิ่มสีเขียวและทำให้ดูเด่น */}
            <TouchableOpacity style={myStyle.btnSave} onPress={saveFruit}>
                <Text style={myStyle.textBtn}>บันทึก</Text>
            </TouchableOpacity>

            {/* ปุ่มลบ: เพิ่มสีแดงเพื่อให้ดูเป็นการลบข้อมูล */}
            <TouchableOpacity style={myStyle.btnDelete} onPress={removeFruit}>
                <Text style={myStyle.textBtn}>ลบ</Text>
            </TouchableOpacity>
           
        </View>
    )
}

const myStyle = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor: '#f5f5f5' // เพิ่มสีพื้นหลังให้อ่อนๆ
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    },
    input:{
        borderWidth:1,
        borderColor: '#ccc',
        borderRadius: 8, // ขอบมน
        width:"80%",
        padding: 12,
        backgroundColor: '#fff',
        marginBottom: 15
    },
    btnSave: {
        backgroundColor: '#28a745', // สีเขียว
        width: '80%',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10
    },
    btnDelete: {
        backgroundColor: '#dc3545', // สีแดง
        width: '80%',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center'
    },
    textBtn: {
        color: '#fff', // ตัวอักษรสีขาว
        fontWeight: 'bold',
        fontSize: 16
    }
})