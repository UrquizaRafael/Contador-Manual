import { Pressable,StyleSheet,Text, View } from "react-native";

export default function TextButton(props) {

    function onTabHandler () {
        props.onTab();

    }

    return (
        <View>
            <Pressable onPress ={onTabHandler}>
                <View style={Styles.buttonContainer} >
                    <Text style={Styles.textStyle}>{props.title}</Text>
                </View>
            </Pressable>
        </View>

    )

}

const Styles =StyleSheet.create({
    buttonContainer:{
        paddingVertical:8,
        paddingHorizontal:16,
        backgroundColor: 'green',
    },

    textStyle:{
        color: 'white',
        fontSize: 20,
    }
})