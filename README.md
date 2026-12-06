# Encontrei!

Aplicativo mobile para reportar objetos perdidos e encontrados no campus do IFSertãoPE - Campus Ouricuri.

## Integrantes

- Luis Carlos
- Yago Ruan
- Igor Andrade
- Jamerson Gabriel
- Claudio Galvão

## Sobre o app

O Encontrei! permite que alunos publiquem objetos perdidos ou encontrados no campus. Cada usuário gerencia suas próprias publicações e pode entrar em contato com quem encontrou ou perdeu o objeto.

## Funcionalidades

- Cadastro e login com e-mail e senha
- Publicar objetos perdidos ou encontrados
- Filtrar publicações por tipo (todos, perdidos, encontrados)
- Editar e excluir suas próprias publicações
- Segurança: só o dono da publicação pode editar ou excluir

## Tecnologias

- React Native com Expo
- Firebase Authentication
- Firebase Firestore

## Como rodar

1. Clone o repositório:
   ```bash
   git clone https://github.com/claudiocavassano/projeto-final-dam.git
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env` na raiz com base no `.env.example` e preencha com as chaves do Firebase
4. Rode o projeto:
   ```bash
   npx expo start
   ```
5. Escaneie o QR code com o Expo Go

## Estrutura do projeto

```
src/
├── components/      # Componentes reutilizáveis
├── context/         # Contexto de autenticação
├── navigation/      # Configuração de rotas
├── screens/         # Telas do aplicativo
└── services/        # Firebase e Firestore
```