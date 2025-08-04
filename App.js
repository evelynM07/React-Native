// App.js
import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
      <ScrollView contentContainerStyle={styles.container}>
        <Image
            source={require('./assets/dog.jpg')}
            style={styles.imagem}
        />

        <Text style={styles.nome}>Evelyn de Moraes Mesquita</Text>
        <Text style={styles.subtitulo}>Estudante de TI</Text>

        <Text style={styles.perguntas}>Quem sou eu?</Text>
        <Text style={styles.respostas}>
          Tenho 17 anos, estou no último ano da escola e também no último
          ano do curso profissionalizante do SENAI como Desenvolvedora de Sistemas.
          Estou começando minha jornada no desenvolvimento mobile com React Native. </Text>
        {'\n'}
        <Text style={styles.perguntas}>Formação</Text>
        <Text style={styles.respostas}>
            Curso Técnico em Tecnologia da Informação – SENAI (em andamento) {'\n'}
            Ensino Médio – SESI (em andamento) {'\n'}
            Curso de React Native - Primeira aula hoje!
        </Text>
        {'\n'}
        <Text style={styles.perguntas}>Habilidades</Text>
        <Text style={styles.respostas}>
            Empatia e escuta ativa {'\n'}
            Organização e proatividade {'\n'}
          Conhecimento básico em JavaScript{'\n'}
          Iniciando com React Native{'\n'}
        </Text>

        <StatusBar style="auto" />
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f8effa',
  },
  imagem: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 20,
  },
  nome: {
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#d291dc',
  },
  subtitulo: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    color: 'gray',
  },
  perguntas: {
    fontSize: 30,
    fontWeight: '600',
    marginTop: 15,
    color: '#d291dc',
  },
  respostas: {
    fontSize: 20,
    color: '#555',
    lineHeight: 24,
  },
});
