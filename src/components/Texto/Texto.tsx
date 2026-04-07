
import {Text , StyleSheet, StyleProp, TextStyle} from "react-native";

type TextoProps ={
    texto : string;
    style : StyleProp<TextStyle>;
};

const Texto = ({texto, style}:TextoProps)=> {
return <Text style={[estilo.texto , style]}>{texto}</Text>;
}

const estilo = StyleSheet.create({
    texto :{
        color :"#000",

            
        
    }
});

export default Texto;