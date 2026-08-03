import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE = "@ecopontos";

export async function listarEcopontos() {
  const json = await AsyncStorage.getItem(CHAVE);
  return json ? JSON.parse(json) : [];
}

export async function salvarEcoponto(dados) {
  const lista = await listarEcopontos();
  const novo = { ...dados, id: Date.now().toString() };
  lista.push(novo);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(lista));
  return novo;
}

export async function obterEcoponto(id) {
  const lista = await listarEcopontos();
  return lista.find((e) => e.id === id) || null;
}

export async function removerEcoponto(id) {
  const lista = await listarEcopontos();
  const nova = lista.filter((e) => e.id !== id);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(nova));
}
