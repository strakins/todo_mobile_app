import { View, Text, Pressable } from 'react-native'
import styles from '@/constants/styles'

export default function GoalsCard(props) {
  return (
    <View style={styles.goalHolder}>
        <Text style={styles.goalText}>{props.text}</Text>
        <Pressable onPress={props.onDelete.bind(this, props.id)}>
            <Text style={styles.goalBtn}>Delete</Text>
        </Pressable> 
    </View>
  )
}