import { StyleSheet } from "react-native";


export default StyleSheet.create({
  appContainer: {
    flex:1,
    padding: 16,
    backgroundColor: "#6439dbff"
  },
  inputContainer: {
    flex:1,
    justifyContent: 'center',
    gap: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    backgroundColor: "#311b6b"
  },
  close: {
    position: 'absolute',
    top: 10, 
    right: 10,
    fontSize: 40,
    color: 'red'
  },
  inputForm: {
    width: '90%',
    backgroundColor: "blue",
    color: 'white',
    padding: 8,
    height: 50,
    borderRadius: 8
  },
  gaolsContainer: {
    marginTop: 5
  },
  goalHolder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 2,
    backgroundColor: '#07656bff',
    marginBottom: 5,
    alignItems: 'center'
  },
  goalImg: {
    width: 100,
    height: 100,
    margin: 10
  },
  goalText: {
    padding: 15,
    color: 'white',
    marginVertical: 5,
    width: '85%'
  },
  goalBtn: {
    backgroundColor:'red',
    marginRight: 8,
    padding: 6,
    borderRadius: 10,
    color: 'white'
  },
  goalsBtnCtrl: {
    flexDirection: 'row',
    gap: 20
  }
});