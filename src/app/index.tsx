import MinhaImagem from "@/components/MinhaImagem/MinhaImagem";
import PageView from "@/components/PageView/PageView";
import Texto from "@/components/Texto/Texto"
import { Background } from "@react-navigation/elements";
import {StyleSheet, Text , View } from "react-native";

const App = ()=> {
  return(
 <PageView>
    <Texto  texto = "carlos" 
    style={{backgroundColor:"red" , fontSize :40 , borderRadius:40 , padding : 30 }}
    />
    <MinhaImagem uri="https://th.bing.com/th/id/OIP.WRro16bj-JrgNuFgbzJliwHaHa?w=173&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" />
    <MinhaImagem uri="https://th.bing.com/th/id/OIP.cSShcLEtJV5oPcNajCV6sAHaHa?w=162&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  style={{ width:300,height:100}}
    />
   
  </PageView>
  )
};


export default App; 
