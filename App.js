import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {useState} from "react";


export default function App() {

  const [valo1, setValor1] = useState("");
  const [valo2, setValor2] = useState("");
  const [resultado, setResultado] = useState(null);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>Calculadora</Text>

      <TextInput
      style={styles.input}
      placeholder="Digite o primeiro número"
      keyboardType="numeric"
      value={valor1}
      onChangeText={setValor1}
      />

<TextInput
      style={styles.input}
      placeholder="Digite o primeiro número"
      keyboardType="numeric"
      value={valor2}
      onChangeText={setValor2}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize:28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 18,
    width: "80%",
    marginBottom: 15,
    textAlign: "center",
  },
});
