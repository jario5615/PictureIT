import { Text, View} from "react-native";
import Button from '@/components/Button';
import {styles} from '@/components/Styles';

export default function Index() {
  return (
    <View style={styles.container}>
        <Text style={styles.text}>Home Screen</Text>
        <View style={styles.footerContainer}>
            <Button label="Create"  link="/create" />
            <Button label="Your Cards" />
            <Button label="Browse Cards" />
            <Button label="Login" />
        </View>
    </View>
  );
}
