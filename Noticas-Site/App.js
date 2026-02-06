import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Modal, TextInput, Pressable } from 'react-native';
import { Ionicons, EvilIcons} from '@expo/vector-icons';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [perfilAberto, setPerfilAberto] = useState(false);

  return (
    <View style={styles.container}>

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>Pou News</Text>

        <TouchableOpacity onPress={() => setPerfilAberto(true)}>
          <Ionicons name="person-circle-outline" size={45} color="#fff" />
        </TouchableOpacity>
      </View>

      {menuOpen && (
        <View style={styles.sidebar}>
          <MenuItem icon="home" text="Home" />
          <MenuItem icon="football" text="Esporte" />
          <MenuItem icon="globe" text="Mundo" />
          <MenuItem icon="code-slash" text="Tecnologia" />
        </View>
      )}

      <ScrollView style={styles.content}>
        <NewsItem
          title="Manchester vence Newcastle por 3x1 em partida emocionante"
        />
        <NewsItem 
          title="Ataque em mesquita no Paquistão deixa dezenas de mortos e feridos" 
        />
        <NewsItem 
          title="Mercado de tecnologia em queda devido a receios com IA" 
        />
      </ScrollView>

      <Modal transparent visible={perfilAberto} animationType="fade">
        <View style={styles.modalFundo}>
          <View style={[styles.perfilConteudo]}>
            <Pressable style={styles.fechar} onPress={() => setPerfilAberto(false)}>
              <EvilIcons name="close" size={24} color="black"/>
            </Pressable>

            <Text style={[styles.loginTitulo]}>Login</Text>

            <Text style={[styles.label]}>Email</Text>
            <TextInput
              placeholder="exemplo@email.com"
              style={[styles.input]}
            />

            <Text style={[styles.label]}>Senha</Text>
            <TextInput
              placeholder="Digite sua senha"
              secureTextEntry
              style={[styles.input]}
            />

            <TouchableOpacity style={[styles.botao]}>
              <Text style={styles.botaoTexto}>Entrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function MenuItem({ icon, text }) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <Ionicons name={icon} size={22} color="#fff" />
      <Text style={styles.menuText}>{text}</Text>
    </TouchableOpacity>
  );
}

function NewsItem({ image, title }) {
  return (
    <View style={styles.newsItem}>
      {image && <Image source={{ uri: image }} style={styles.newsImage} />}
      <Text style={styles.newsTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6b9e82',
  },
  topBar: {
    height: 60,
    backgroundColor: '#111',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    elevation: 5,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 10,
  },
  sidebar: {
    position: 'absolute',
    top: 60,
    left: 0,
    width: 200,
    height: '25%',
    backgroundColor: '#111',
    zIndex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuText: {
    color: '#fff',
    marginLeft: 12,
    fontSize: 16,
  },
  newsItem: {
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    width: '90%',
    alignSelf: 'center',
  },
  newsImage: {
    width: '100%',
    height: 120,
  },
  newsTitle: {
    padding: 8,
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  perfilConteudo: {
    width: '85%',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 10,
    padding: 20,
  },
  fechar: {
    alignSelf: 'flex-end',
  },
  fecharTexto: {
    fontSize: 20,
  },
  loginTitulo: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#000',
    fontFamily: 'Montserrat',
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 10,
    fontFamily: 'Montserrat',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingVertical: 5, 
    marginBottom: 15,
    fontSize: 16,
    color: '#162938',
  },
  botao: {
    backgroundColor: '#162938',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});