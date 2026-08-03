# EcoRP

Aplicativo mobile desenvolvido em **React Native** com **Expo** para gerenciamento de ecopontos e agendamento de coleta de resíduos eletrônicos em Ribeirão Preto (SP). O app é composto por dois módulos principais: **EcoPontos** (módulo de mapa e cadastro de pontos de coleta) e **Agendamento** (módulo de solicitação de coleta via WhatsApp).

---

## Estrutura do Projeto

```
EcoRPCorrigido-main/
├── EcoPontos/               # Módulo principal de ecopontos
│   ├── _layout.js           # Configuração de rotas (Stack Navigator)
│   ├── index.js             # Tela inicial (Home)
│   ├── ecopontos.js         # Listagem de ecopontos
│   ├── ecoponto/[id].js     # Detalhes de um ecoponto específico
│   ├── novo.js              # Formulário de cadastro de novo ecoponto
│   ├── agendamentos.js      # Tela de agendamentos (em breve)
│   ├── recompensas.js       # Tela de recompensas (em breve)
│   ├── pagamento.js         # Tela de pagamento (em breve)
│   └── conta.js             # Tela de perfil do usuário
├── Agendamento/             # Módulo de agendamento de coleta
│   ├── app/
│   │   ├── index.tsx        # Redireciona para a tela de agendamento
│   │   └── agendamento.tsx  # Tela principal de agendamento
│   └── components/          # Componentes compartilhados do módulo
├── src/
│   ├── components/
│   │   ├── BottomNav.js     # Barra de navegação inferior
│   │   ├── EcopontoCard.js  # Card de ecoponto na listagem
│   │   ├── MapaEcoponto.js  # Componente de mapa (mobile)
│   │   └── MapaEcoponto.web.js  # Componente de mapa (web)
│   ├── storage/
│   │   └── ecopontos.js     # CRUD de ecopontos com AsyncStorage
│   └── services/
│       └── geocode.js       # Serviço de geocodificação de endereços
└── index.js                 # Entry point da aplicação
```

---

## Tecnologias Utilizadas

- **React Native** — Framework para desenvolvimento mobile multiplataforma
- **Expo** — Plataforma de build e acesso a APIs nativas
- **Expo Router** — Navegação baseada em arquivos (file-based routing)
- **AsyncStorage** — Persistência local de dados no dispositivo
- **expo-location** — Acesso à geolocalização do dispositivo
- **expo-image-picker** — Seleção de fotos da galeria
- **@expo/vector-icons (Ionicons)** — Biblioteca de ícones
- **react-native-maps** — Renderização de mapas

---

## Módulo EcoPontos

### Tela Inicial — `EcoPontos/index.js`

A tela inicial é o ponto de entrada do módulo EcoPontos. Ela exibe uma saudação personalizada ao usuário e apresenta duas ações principais.

**Funcionalidades:**
- Busca o nome do usuário salvo no `AsyncStorage` e exibe uma saudação personalizada (ex: "Olá, Roberto!")
- Gera um **avatar com as iniciais** do nome do usuário no canto superior direito, que ao ser tocado navega para a tela de Conta
- Botão **"Cadastrar Ecoponto"** — navega para o formulário de registro de novo ecoponto
- Botão **"Fazer Agendamento"** — navega para a tela de agendamentos

**Navegação:** Barra inferior (`BottomNav`) com acesso a Início, Ecopontos, Agendamentos, Recompensas e Conta.

---

### Tela de Ecopontos — `EcoPontos/ecopontos.js`

Lista todos os ecopontos cadastrados pelo usuário no dispositivo.

**Funcionalidades:**
- **Contador dinâmico** no cabeçalho: exibe quantos pontos estão cadastrados ("X pontos cadastrados")
- **Estado de carregamento**: exibe um `ActivityIndicator` enquanto os dados são carregados do `AsyncStorage`
- **Estado vazio**: quando não há ecopontos, exibe um ícone e uma mensagem orientando o usuário a cadastrar o primeiro ponto
- **Lista de cards**: cada ecoponto é exibido como um `EcopontoCard` com foto, nome, endereço resumido e badge de categoria
- **Botão FAB (Floating Action Button)**: botão circular no canto superior direito com ícone `+` para cadastrar um novo ecoponto
- Ao tocar em um card, o usuário é direcionado para a tela de detalhes do ecoponto (`/ecoponto/[id]`)

**Atualização automática:** usa `useFocusEffect` para recarregar a lista sempre que a tela entra em foco (ex: ao voltar da tela de cadastro).

---

### Tela de Detalhes do Ecoponto — `EcoPontos/ecoponto/[id].js`

Exibe informações detalhadas de um ecoponto selecionado, com mapa interativo.

**Funcionalidades:**
- **Mapa em tela cheia** (área superior) com marcador no local exato do ecoponto, usando latitude/longitude obtidas no cadastro
- **Botão de voltar flutuante** sobre o mapa
- **Bottom sheet** (painel inferior arredondado) com:
  - Foto do ecoponto (se houver)
  - Nome e endereço completo
  - Badge da categoria (Eletrônicos, Recicláveis ou Entulho)
  - Texto de termos e política de privacidade
- **Botão "Excluir"**: exibe um `Alert` de confirmação antes de remover o ecoponto do `AsyncStorage`
- **Botão "Confirmar"**: abre o Google Maps (ou Maps no iOS) com navegação até o endereço do ecoponto

---

### Tela de Cadastro de Ecoponto — `EcoPontos/novo.js`

Formulário completo para reportar um novo ponto de coleta de resíduos.

**Funcionalidades:**

**Seleção de Categoria**
- Chips de seleção: **Eletrônicos**, **Recicláveis**, **Entulho**
- Apenas uma categoria pode estar ativa por vez; tocar novamente deseleciona

**Upload de Foto**
- Área tracejada que abre a galeria do dispositivo ao ser tocada
- Solicita permissão de acesso à galeria
- Preview da imagem após seleção com opção de "Remover foto"
- Imagem redimensionada com qualidade 0.6 e proporção 4:3

**Campo de Localização**
- Campo de texto livre para digitar o endereço manualmente
- Botão **"Detectar Localização"**: usa o GPS do dispositivo para obter o endereço atual via `reverseGeocodeAsync`, preenchendo automaticamente o campo com rua, bairro e cidade

**Envio**
- Ao tocar em **"Enviar"**, o endereço digitado é geocodificado (convertido para coordenadas lat/lon) via serviço externo
- Se o endereço não for encontrado, exibe alerta pedindo mais especificidade (incluir cidade ou CEP)
- O ecoponto é salvo no `AsyncStorage` com todos os dados (nome, categoria, foto, coordenadas)
- Após o salvamento, volta automaticamente para a tela anterior

---

### Tela de Agendamentos — `EcoPontos/agendamentos.js`

Tela reservada para futuras funcionalidades de agendamento dentro do módulo EcoPontos.

**Status atual:** Em desenvolvimento. Exibe ícone de calendário e mensagem "Em breve — Aqui você poderá agendar coletas e acompanhar seus agendamentos."

---

### Tela de Recompensas — `EcoPontos/recompensas.js`

Tela reservada para o sistema de pontos e recompensas por reportar ecopontos.

**Status atual:** Em desenvolvimento. Exibe ícone de presente e mensagem "Em breve — Aqui você verá seus pontos e recompensas por reportar ecopontos."

---

### Tela de Conta — `EcoPontos/conta.js`

Tela de perfil do usuário.

**Status atual:** Em desenvolvimento. Exibe avatar genérico, nome "Usuário" e mensagem informando que é possível gerenciar perfil, configurações e preferências.

---

## Módulo Agendamento

### Tela de Agendamento — `Agendamento/app/agendamento.tsx`

Tela principal do módulo de agendamento de coleta de lixo eletrônico. O fluxo envia uma mensagem pré-formatada para o WhatsApp da empresa **CR Reciclar**.

**Funcionalidades:**

**Modo Claro / Escuro**
- Botão redondo no canto superior direito alterna entre tema claro e escuro
- A paleta de cores de todo o layout muda dinamicamente conforme o tema selecionado

**Tipo de Item Principal**
- Três chips de seleção: **Informática**, **Eletro**, **Celulares**
- Chip selecionado fica com fundo preto (ou branco no modo escuro)

**Descrição dos Itens**
- Campo de texto multilinha dentro de uma caixa tracejada
- Placeholder orienta o usuário: "Descreva detalhadamente o que você deseja descartar (Ex: 1 monitor, 2 teclados velhos...)"
- Campo obrigatório — o botão "AGENDAR" não envia se estiver vazio

**Local de Coleta**
- Exibe o endereço atual formatado dinamicamente
- Ao tocar, abre um **Modal de Configuração de Endereço** com os campos:
  - **Tipo de Logradouro**: chips rápidos para selecionar Avenida, Rua ou Outros
  - **Nome do Logradouro**: campo de texto (ex: Maurílio Biagi)
  - **Número**: campo numérico
  - **Complemento**: campo opcional (ex: Apt 42, Bloco B)
  - **Bairro** e **Cidade**: campos lado a lado
  - **Instruções para o Motorista**: campo multilinha para observações (ex: interfone quebrado, entrar pela lateral)
  - Botão **"Confirmar Endereço"** fecha o modal e atualiza o endereço exibido
- Endereço pré-preenchido com valores padrão de Ribeirão Preto (Av. Maurílio Biagi, 2103, Ribeirânia)

**Período Preferencial**
- Dois botões de seleção: **Manhã** e **Tarde**

**Botão AGENDAR**
- Valida se a descrição dos itens foi preenchida e se o endereço está completo
- Monta uma mensagem formatada com categoria, período, endereço e descrição dos itens
- Abre o **WhatsApp** (app ou web) diretamente na conversa com o número da CR Reciclar com a mensagem pré-preenchida
- Formato da mensagem enviada:
  ```
  Olá, CR Reciclar! Quero agendar uma coleta.

  📂 Categoria: Informática
  ⏰ Período: Manhã
  📍 Endereço:
  Avenida Maurílio Biagi, nº 2103, Ribeirânia - Ribeirão Preto

  📝 Obs. Motorista:
  [instruções opcionais]

  📦 Itens para coletar:
  [descrição dos itens]
  ```

---

## Componentes Compartilhados

### BottomNav — `src/components/BottomNav.js`

Barra de navegação inferior presente em todas as telas principais do módulo EcoPontos.

- Cinco abas: **Início**, **Ecopontos**, **Agendamentos**, **Recompensas** e **Conta**
- Aba ativa é destacada com ícone preenchido e texto em preto; abas inativas ficam em cinza claro
- A aba ativa é detectada comparando o `pathname` atual da rota com o `route` de cada aba

### EcopontoCard — `src/components/EcopontoCard.js`

Card reutilizável para exibição de um ecoponto na listagem.

- Exibe foto (thumbnail 60×60) ou ícone placeholder caso não haja foto
- Nome do ecoponto em destaque, endereço resumido (rua, bairro, cidade) e badge da categoria
- Efeito de escala ao pressionar
- Ícone de seta à direita indicando que é navegável

### MapaEcoponto — `src/components/MapaEcoponto.js` / `MapaEcoponto.web.js`

Componente de mapa com marcador para exibir a localização de um ecoponto.

- Versão mobile usa `react-native-maps`
- Versão web usa implementação alternativa compatível com navegadores
- Recebe `latitude`, `longitude`, `titulo` e `descricao` como props

---

## Armazenamento de Dados

O app utiliza **AsyncStorage** para persistência local. Os dados dos ecopontos são armazenados sob a chave `@ecopontos` como um array JSON.

Cada ecoponto possui a seguinte estrutura:

```json
{
  "id": "1718000000000",
  "nome": "Av. Paulista, 1000, Bela Vista, São Paulo",
  "descricao": "Categoria: Eletrônicos",
  "categoria": "Eletrônicos",
  "rua": "Av. Paulista, 1000, Bela Vista, São Paulo",
  "numero": "",
  "bairro": "",
  "cidade": "",
  "cep": "",
  "fotoUri": "file:///...",
  "latitude": -23.5613,
  "longitude": -46.6564
}
```

Funções disponíveis em `src/storage/ecopontos.js`:

| Função | Descrição |
|---|---|
| `listarEcopontos()` | Retorna todos os ecopontos salvos |
| `salvarEcoponto(dados)` | Adiciona um novo ecoponto com ID gerado pelo timestamp |
| `obterEcoponto(id)` | Retorna um ecoponto específico pelo ID |
| `removerEcoponto(id)` | Remove um ecoponto pelo ID |

---

## Como Executar

### Pré-requisitos
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npx expo start
```

### Executar cada módulo

```bash
# Módulo EcoPontos (pasta raiz)
npx expo start

# Módulo Agendamento
cd Agendamento
npx expo start
```

Use o aplicativo **Expo Go** no seu celular para escanear o QR Code e visualizar o app em tempo real.
