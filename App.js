import * as React from 'react';
import { Text, View, Image, FlatList, TouchableOpacity, Alert, TextInput } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Stack = createNativeStackNavigator();

const pratos = [
  {
    id: '1',
    nome: 'Baião de Dois',
    descricao: 'Arroz com feijão verde, queijo coalho e carne seca, típico do sertão nordestino.',
    preco: 32.0,
    imagem: { uri: 'https://minervafoods.com/wp-content/uploads/2022/12/baiao_de_dois-1.jpg' },
  },
  {
    id: '2',
    nome: 'Carne de Sol com Macaxeira',
    descricao: 'Carne de sol grelhada com mandioca, manteiga de garrafa e cebola roxa.',
    preco: 38.0,
    imagem: { uri: 'https://assets.unileversolutions.com/recipes-v2/173870.jpg' },
  },
  {
    id: '3',
    nome: 'Moqueca de Peixe',
    descricao: 'Peixe ensopado com leite de coco, pimentões e coentro fresco.',
    preco: 42.0,
    imagem: { uri: 'https://conteudo.imguol.com.br/c/entretenimento/02/2020/03/31/moqueca-de-peixe-1585666205541_v2_4x3.jpg' },
  },
  {
    id: '4',
    nome: 'Cuscuz com Ovo e Queijo',
    descricao: 'Cuscuz nordestino com ovo frito e queijo coalho derretido.',
    preco: 25.0,
    imagem: { uri: 'https://www.deline.com.br/assets/images/recipes/cuscuz-com-ovo-e-queijo-coalho/desktop/thumb-large.jpg?v3?1761325709535' },
  },
  {
    id: '5',
    nome: 'Escondidinho de Carne Seca',
    descricao: 'Purê de macaxeira com recheio de carne seca e queijo gratinado.',
    preco: 35.0,
    imagem: { uri: 'https://i0.wp.com/espetinhodesucesso.com/wp-content/uploads/2025/06/Escondidinho-de-carne-seca-1.jpg?resize=800%2C450&ssl=1' },
  },
];

function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff8f0', alignItems: 'center', justifyContent: 'center' }}>
      <Image
  source={require('./assets/logo.png')}
  style={{ width: 400, height: 400, marginBottom: 10 }}
/>

      <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#8B0000', textAlign: 'center' }}>
        Restaurante Sabor Nordestino
      </Text>

      <Text style={{ fontSize: 20, marginTop: 10, color: '#a0522d' }}>
        Bem-vindo! Escolha um prato delicioso!
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#d2691e',
          padding: 12,
          borderRadius: 10,
          marginTop: 20,
        }}
        onPress={() => navigation.navigate('Cardápio')}
      >
        <Text style={{ color: '#fff', fontSize: 18 }}>Ver Cardápio</Text>
      </TouchableOpacity>
    </View>
  );
}

function MenuScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff8f0', padding: 10 }}>
      <FlatList
        data={pratos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: '#ffe4c4',
              borderRadius: 10,
              marginVertical: 8,
              padding: 10,
            }}
            onPress={() => navigation.navigate('Detalhes', { prato: item })}
          >
            <Image source={item.imagem} style={{ width: '100%', height: 150, borderRadius: 10 }} />
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#8B0000', marginTop: 10 }}>{item.nome}</Text>
            <Text style={{ fontSize: 16, marginTop: 4 }}>R$ {item.preco.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function DetailScreen({ route, navigation, adicionarAoCarrinho }) {
  const { prato } = route.params;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff8f0', padding: 20, alignItems: 'center' }}>
      <Image source={prato.imagem} style={{ width: 220, height: 220, borderRadius: 15, marginBottom: 20 }} />

      <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#8B0000', marginBottom: 10 }}>{prato.nome}</Text>

      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>{prato.descricao}</Text>

      <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#d2691e', marginBottom: 20 }}>
        R$ {prato.preco.toFixed(2)}
      </Text>

      <TouchableOpacity
        style={{ backgroundColor: '#8B0000', padding: 12, borderRadius: 10 }}
        onPress={() => {
          adicionarAoCarrinho(prato);
          navigation.navigate("Endereço");
        }}
      >
        <Text style={{ color: '#fff', fontSize: 18 }}>Fazer Pedido</Text>
      </TouchableOpacity>
    </View>
  );
}

function CartScreen({ carrinho, limparCarrinho }) {
  const total = carrinho.reduce((acc, item) => acc + item.preco, 0);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff8f0', padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#8B0000', marginBottom: 20 }}>Seu Carrinho</Text>

      {carrinho.length === 0 ? (
        <Text style={{ fontSize: 18 }}>Nenhum item adicionado.</Text>
      ) : (
        <>
          {carrinho.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, marginBottom: 8 }}>
              • {item.nome} - R$ {item.preco.toFixed(2)}
            </Text>
          ))}

          <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 15 }}>Total: R$ {total.toFixed(2)}</Text>

          <TouchableOpacity
            style={{ backgroundColor: '#228B22', padding: 12, borderRadius: 10, marginTop: 20 }}
            onPress={() => {
              Alert.alert('Pedido confirmado', 'Seu pedido foi realizado com sucesso!');
              limparCarrinho();
            }}
          >
            <Text style={{ color: '#fff', fontSize: 18 }}>Confirmar Pedido</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

function EnderecoScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff8f0', padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#8B0000', marginBottom: 20 }}>
        Endereço de Entrega
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>Digite seu endereço:</Text>

      <TextInput
        placeholder="Rua, número, bairro..."
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          borderRadius: 10,
          backgroundColor: '#fff',
        }}
      />

      <TouchableOpacity
        style={{
          backgroundColor: '#8B0000',
          padding: 12,
          borderRadius: 10,
          marginTop: 20,
        }}
        onPress={() => navigation.navigate('Pagamento')}
      >
        <Text style={{ color: '#fff', fontSize: 18 }}>Continuar</Text>
      </TouchableOpacity>
    </View>
  );
}

function PagamentoScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff8f0', padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#8B0000', marginBottom: 20 }}>
        Forma de Pagamento
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>Selecione a forma de pagamento:</Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#ffe4c4',
          padding: 12,
          borderRadius: 10,
          marginBottom: 10,
        }}
        onPress={() => navigation.navigate("Carrinho")}
      >
        <Text style={{ fontSize: 18, color: '#8B0000' }}>Pix</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: '#ffe4c4',
          padding: 12,
          borderRadius: 10,
          marginBottom: 10,
        }}
        onPress={() => navigation.navigate("Carrinho")}
      >
        <Text style={{ fontSize: 18, color: '#8B0000' }}>Cartão de Crédito</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: '#ffe4c4',
          padding: 12,
          borderRadius: 10,
        }}
        onPress={() => navigation.navigate("Carrinho")}
      >
        <Text style={{ fontSize: 18, color: '#8B0000' }}>Dinheiro</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [carrinho, setCarrinho] = React.useState([]);

  const adicionarAoCarrinho = (prato) => {
    setCarrinho((prev) => [...prev, prato]);
  };

  const limparCarrinho = () => {
    setCarrinho([]);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Início" component={HomeScreen} />
          <Stack.Screen name="Cardápio" component={MenuScreen} />
          <Stack.Screen name="Detalhes">
            {(props) => <DetailScreen {...props} adicionarAoCarrinho={adicionarAoCarrinho} />}
          </Stack.Screen>
          <Stack.Screen name="Endereço" component={EnderecoScreen} />
          <Stack.Screen name="Pagamento" component={PagamentoScreen} />
          <Stack.Screen name="Carrinho">
            {(props) => <CartScreen {...props} carrinho={carrinho} limparCarrinho={limparCarrinho} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}