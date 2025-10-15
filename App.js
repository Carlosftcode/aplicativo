import React, { useState, useEffect } from 'react';
import { View, Button, StyleSheet, Text, FlatList } from 'react-native';
import { Audio } from 'expo-av';
import { Image } from 'react-native';

<Image
source={require('./assets/capa.png')}
style={{with: 200, height: 300, marginBottom: 20}}/>


export default function App() {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Lista de áudios com título e arquivo
  const chapters = [
    { title: 'Capítulo 1', file: require('./assets/capitulo1.mp3') },
    { title: 'Capítulo 2', file: require('./assets/capitulo2.mp3') },
    { title: 'Capítulo 3', file: require('./assets/capitulo3.mp3') },
  ];

  // Função para tocar o áudio
  async function playAudio(index) {
    // Para o áudio anterior
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
    }

    const { sound: newSound } = await Audio.Sound.createAsync(
      chapters[index].file
    );
    setSound(newSound);
    setCurrentIndex(index);
    await newSound.playAsync();
    setIsPlaying(true);
  }

  // Pausar áudio
  async function pauseAudio() {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  }

  // Função para próximo capítulo
  function nextChapter() {
    const nextIndex = (currentIndex + 1) % chapters.length;
    playAudio(nextIndex);
  }

  // Função para capítulo anterior
  function prevChapter() {
    const prevIndex = (currentIndex - 1 + chapters.length) % chapters.length;
    playAudio(prevIndex);
  }

  // Limpar o som quando o componente for desmontado
  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meu Audiobook</Text>
      <Text style={styles.chapter}>Capítulo Atual: {chapters[currentIndex].title}</Text>

      <View style={styles.buttons}>
        <Button title="Anterior" onPress={prevChapter} />
        <View style={{ width: 10 }} />
        <Button
          title={isPlaying ? "Pausar" : "Tocar"}
          onPress={() => (isPlaying ? pauseAudio() : playAudio(currentIndex))}
        />
        <View style={{ width: 10 }} />
        <Button title="Próximo" onPress={nextChapter} />
      </View>

      <FlatList
        data={chapters}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Button
            title={item.title}
            onPress={() => playAudio(index)}
            color={index === currentIndex ? 'green' : 'blue'}
          />
        )}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  chapter: {
    fontSize: 20,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    marginBottom: 20,
  },
});
