import { Text, View } from "react-native";
import {styles} from '@/components/Styles';
import Button from "@/components/Button";
import {Image} from "expo-image";
import * as ImagePicker from "expo-image-picker";
import {useState} from "react";

const PlaceholderImage = require('@/assets/images/Placeholder.png');

export default function Create(){

    const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);

    const pickImageAsync = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        })

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri);
        } else {alert("No image selected!");}
    }

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Image source={PlaceholderImage} style={styles.image} />
            </View>
            <View style={styles.footerContainer}>
                <Button label={'Select Image'} onPress={pickImageAsync}/>
            </View>
        </View>
    )
}