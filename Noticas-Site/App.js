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

        <Text style={styles.title}>Atlas News</Text>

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
          image='https://rollingstone.com.br/wp-content/uploads/2025/11/Labubu-miniatura-de-pelucia-que-virou-febre-global-vai-ganhar-filme-.jpg'
          title="Labubu Conquista as Telonas: Miniatura de Pelúcia Ganha Filme Próprio"
        />
        <NewsItem 
          title="Ataque em mesquita no Paquistão deixa dezenas de mortos e feridos"
        />
        <NewsItem 
          title="Mercado de tecnologia em queda devido a receios com IA" 
        />
        <NewsItem 
          title="Manchester City vence o Liverpool por 2 a 1 em grande duelo" 
        />
        <NewsItem 
          title="Nova ferramenta de inteligência artificial promete aumentar a produtividade no trabalho"
        />
        <NewsItem 
          title="Líderes mundiais se reúnem para discutir mudanças climáticas e segurança global"
        />
      </ScrollView>

      <Modal transparent visible={perfilAberto} animationType="fade">
        <View style={styles.modalFundo}>
          <View style={[styles.perfilConteudo]}>
            <Pressable style={styles.fechar} onPress={() => setPerfilAberto(false)}>
              <EvilIcons name="close" size={24} color="#fff"/>
            </Pressable>

            <Text style={[styles.loginTitulo]}>Login</Text>

            <Text style={[styles.label]}>Email</Text>
            <TextInput placeholder="exemplo@email.com" style={[styles.input]}/>

            <Text style={[styles.label]}>Senha</Text>
            <TextInput placeholder="Digite sua senha" secureTextEntry style={[styles.input]}/>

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
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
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
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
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
    backgroundColor: 'rgba(22, 41, 56, 0.91)',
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
    color: '#fff',
    fontFamily: 'Montserrat',
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 10,
    fontFamily: 'Montserrat',
    color: '#fff',
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#fff',
    paddingVertical: 5, 
    marginBottom: 15,
    fontSize: 16,
    color: '#fff',
  },
  botao: {
    backgroundColor: '#6b9e82',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});