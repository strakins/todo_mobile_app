import { View, TextInput, Button, Modal, Image } from 'react-native'
import React from 'react'
import styles from '@/constants/styles';
import Ionicons from '@expo/vector-icons/Ionicons'

export default function GoalInput(props) {
  return (
    <Modal animationType='slide'>
      <View style={styles.inputContainer}>
          <Ionicons onPress={props.showModal} name='close-circle-sharp' style={styles.close}/>
          <Image 
            source={require('../assets/images/goal.png')} 
            style={styles.goalImg} 
          />
          <TextInput 
            onChangeText={props.userInput} 
            style={styles.inputForm} 
            placeholder="Enter Ur goal for the day" 
            placeholderTextColor='white'
            value={props.userInputText}
          />
          <View style={styles.goalsBtnCtrl}>
            <Button title="Add Goal" onPress={props.onAddGoalsData} />
            <Button title="Cancel" onPress={props.showModal} />
          </View>
      </View>
    </Modal>
  )
}