import GoalInput from "@/components/goalInput";
import GoalsCard from "@/components/goalsCard";
import styles from "@/constants/styles";
import { useState } from "react";
import { View, Button, FlatList } from "react-native";
import { StatusBar } from "react-native";

export default function Index() {

  const [userInputText, setUserInputText] = useState('');
  const [userGoals, setUserGoals] = useState([]);
  const [modalVisible, setModalVisible] = useState(false)
 
  const userInput = (inputText) => {
    setUserInputText(inputText)
  }

  const AddGoalsData = () => {
    setUserGoals(existingUserGoals => 
      [...existingUserGoals,{ text: userInputText, id: Math.random().toString()}]
    );
    // Add this and value to improve ui experience by clearing inout after data is added
    setUserInputText('');
    setModalVisible(false)
  }

  const handleDeleteGoal = (id) => {
    setUserGoals((existingUserGoals) => {
      return existingUserGoals.filter((goal) => goal.id !== id);
    })
  }

  const handleModalVisibilty = () => {
    setModalVisible(!modalVisible)
  }

  return (
      <>
      <StatusBar barStyle='light-content' />
      <View style={styles.appContainer}>
        <Button title="Add new goal" color='green' onPress={handleModalVisibilty} />
        {
          modalVisible &&
          <GoalInput 
            userInputText={userInputText}  
            userInput={userInput} 
            onAddGoalsData={AddGoalsData} 
            showModal={handleModalVisibilty}
          />
        }
        <View style={styles.gaolsContainer}>
          <FlatList 
            data={userGoals} 
            renderItem={(goalsData) => {
              return (
                <GoalsCard 
                  text={goalsData.item.text} 
                  onDelete={handleDeleteGoal} 
                  id={goalsData.item.id}
                />
              ) 
              }}
            keyExtractor={(item, index) => {
              return item.id
            }}
          />
        </View>
      </View>
   </>
  );
}


