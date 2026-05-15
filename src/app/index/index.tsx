import { MaterialIcons } from "@expo/vector-icons"
import { useCallback, useState } from "react"
import { Alert, FlatList, Image, Linking, Modal, Text, TouchableOpacity, View } from "react-native"

import { colors } from "@/styles/colors"
import { styles } from "./styles"

import { Categories } from "@/components/categories"
import { Link } from "@/components/link"
import { Option } from "@/components/option"
import { linkStorage, LinkStorage } from "@/storage/link-storage"
import { categories } from "@/utils/categories"
import { router, useFocusEffect } from "expo-router"

export default function Index() {
    const [showModal,setShowModal] = useState(false)
    const [links, setLinks] = useState<LinkStorage[]>([])
    const [category, setCategory] = useState(categories[0].name)
    const [link, setLink] = useState<LinkStorage>({} as LinkStorage)

    async function getLinks() {
        try {
            const response = await linkStorage.get()
            
            const filtered = response.filter((link) => link.category === category)
            
            setLinks(filtered)
        } catch(error) {
            Alert.alert("Error", "Something went wrong!")
        }
    }

    function handleDetails(selected: LinkStorage) {
        setShowModal(true)
        setLink(selected)
    }

    async function linkRemove() {
        try {
            await linkStorage.remove(link.id)
            getLinks()
            setShowModal(false)
        } catch(error){
            Alert.alert("Error","Something went wrong. The links wasn't removed!")
        }
    }

    async function handleRemove() {
        Alert.alert("Delete", "Are you sure you want to delete?", [
            { style:"cancel", text: "No" },
            { text: "Yes", onPress: linkRemove }
        ])
    }

    async function handleOpen(){
        try {
            await Linking.openURL(link.url)
            setShowModal(false)
        } catch(error) {
            Alert.alert("Link", "The link couldn'st be opened!")
        }
    }

    useFocusEffect(useCallback(()=> {
        getLinks()
    }, [category]))
    return (
        <View style = { styles.container }>
            <View style = { styles.header }>
                <Image style = { styles.logo } source={require("@/assets/logo.png")}/>
                <TouchableOpacity onPress={()=>router.navigate("/add")} activeOpacity={0.5}>
                    <MaterialIcons name="add" size= {32} color = { colors.green[300] } />
                </TouchableOpacity>
            </View>
            <Categories onChange={setCategory} selected={category}/>

            <FlatList 
                data={links}
                keyExtractor={(item)=> item.id}
                renderItem={({ item })=> (
                    <Link 
                        name={item.name}
                        url={item.url}
                        onDetails={()=> handleDetails(item)}
                    />
                )}
                style={styles.links}
                contentContainerStyle={styles.linksContent}
                showsVerticalScrollIndicator={false}
            />

            <Modal transparent visible={showModal} animationType="slide">
                <View style={styles.modal}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalCategory}>{link.category}</Text>
                            <TouchableOpacity onPress={()=>setShowModal(false)}>
                                <MaterialIcons name="close" size={20} color={colors.gray[400]}/>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.modalLinkName}>
                            {link.name}
                        </Text>
                        <Text style={styles.modalUrl}>
                            {link.url}
                        </Text>

                        <View style={styles.modalFooter}>
                            <Option name="Delete" icon="delete" variant="secondary" onPress={handleRemove}/>
                            <Option name="Open" icon="language" onPress={handleOpen}/>
                        </View>
                    </View>

                </View>
            </Modal>
            
        </View> 
    )
}
