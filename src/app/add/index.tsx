import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/styles/colors";
import { router } from "expo-router";
import { styles } from "./styles";

import { Button } from "@/components/button";
import { Categories } from "@/components/categories";
import { Input } from "@/components/input";
import { linkStorage } from "@/storage/link-storage";

export default function Add() {

    const [name,setName] = useState("")
    const [url,setUrl] = useState("")
    const [category,setCategory] = useState("")

    async function handleAdd() {
        try {
            if(!category) {
                return Alert.alert("Category", "Select the cateogry.")
            }
            if(!name.trim()) {
                return Alert.alert("Name", "Enter the name.")
            }
            if(!url.trim()) {
                return Alert.alert("URL", "Enter the URL.")
            }

            await linkStorage.save({
                id: new Date().getTime().toString(),
                name,
                url,
                category,
            })

            Alert.alert("Success","New item added", [
                { text: "Ok", onPress: ()=> router.back() }
            ])

        
        } catch(error) {
            Alert.alert("Something went wrong. The link could not to be saved. ")
            console.log(error)
        }
    }

    return(
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={()=>router.back()} activeOpacity={0.5}>
                    <MaterialIcons name="arrow-back" size={32} color={colors.gray[200]}/>
                </TouchableOpacity>
                <Text style={styles.title}>New</Text>
            </View>
            <Text style={styles.label}>Select a category</Text>
            <Categories onChange={setCategory} selected={category} />
            <View style={styles.form}>
                <Input placeholder="Name" onChangeText={setName} autoCorrect={false} autoCapitalize="none"/>
                <Input placeholder="Url" onChangeText={setUrl} autoCorrect={false} autoCapitalize="none"/>
                <Button title="Add" onPress={handleAdd}></Button>
            </View>
        </View>
    )
}
