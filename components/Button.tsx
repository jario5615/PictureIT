import { StyleSheet, View, Pressable, Text } from 'react-native';
import {Href, useRouter} from 'expo-router';

type Props = {
    label: string;
    link?: string;
    onPress?: () => void;
};

export default function Button({ label, link = '', onPress}: Props) {
    const router = useRouter();

    if (onPress !== null) {
        return (
            <View style={styles.buttonContainer}>
                <Pressable style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonLabel}>{label}</Text>
                </Pressable>
            </View>
        )
    }

    if (link !== '') {
        return (
        <View style={styles.buttonContainer}>
            <Pressable style={styles.button} onPress={() => router.navigate(link as Href) }>
                <Text style={styles.buttonLabel}>{label}</Text>
            </Pressable>
        </View>
        )
    }
    return (
        <View style={styles.buttonContainer}>
            <Pressable style={styles.button} onPress={() => alert('You pressed a button.')}>
                <Text style={styles.buttonLabel}>{label}</Text>
            </Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    buttonContainer: {
        width: 160,
        height: 68,
        marginHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 3,
    },
    button: {
        borderRadius: 10,
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        borderWidth: 4,
        borderColor: '#f00'
    },
    buttonLabel: {
        color: '#25292e',
        fontSize: 16,
    },
});
