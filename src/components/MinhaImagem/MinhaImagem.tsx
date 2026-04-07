import { Image, ImageStyle, StyleProp, StyleSheet ,} from "react-native"

type ImagemProps = {
     uri: string
     style?: StyleProp<ImageStyle>
};
const MinhaImagem = ({uri,}:ImagemProps) => {
    return (
        <Image
            style={estilo.imagem}
            source={{ uri }}
        />
    )
}

const estilo = StyleSheet.create({
    imagem: {
        width: 60,
        height :60,
        borderRadius :20,
        
       
        
    }
})

export default MinhaImagem;