# 🎙️ Podcast Management API

API REST simples e eficiente para gerenciamento e filtragem de episódios de podcasts, desenvolvida com **Node.js** e **TypeScript**, sem uso de frameworks.

---

## 📌 Descrição

A **Podcast Management API** permite listar todos os episódios disponíveis e filtrar episódios por nome de podcast através de endpoints REST.
Projeto desenvolvido como prática no curso **"Jornada para o Futuro - Node JS"** da **DIO**, ministrado por **Felipe Aguiar**.

---

## 🏷️ Badges

![License](https://img.shields.io/badge/license-MIT-orange)
![Node](https://img.shields.io/badge/node-%3E%3D18-blue)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue)
![Status](https://img.shields.io/badge/status-em%20Concluido-green)

---

## 🚀 Funcionalidades

- ✅ Listar todos os episódios
- 🎯 Filtrar episódios por nome do podcast

---

## 🛠️ Tecnologias e Ferramentas

- **Node.js**
- **TypeScript**
- **TSup** (build)
- **tsx** (execução TypeScript)
- **HTTP nativo** (sem Express ou frameworks)
- **Postman** (Para testes de API)

---

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado:

- Node.js (>= 18)
- npm ou yarn

---

## 📥 Instalação

```bash
git clone https://github.com/seu-usuario/podcast-management-api.git

cd podcast-management-api

npm install
```

---

## ▶️ Como executar

### 🔧 Desenvolvimento

```bash
npm run start:dev
```

### 🔄 Modo Watch (recarrega automaticamente)

```bash
npm run watch:dev
```

### 📦 Build do projeto

```bash
npm run build
```

### 🚀 Executar versão compilada

```bash
npm run start:build
```

---

## 🔗 Endpoints da API

### 📃 1. Listar todos os episódios

**GET** `/api/list`

#### Exemplo de requisição:

```bash
GET http://localhost:3000/api/list
```

#### Exemplo de resposta:

```json
[
  {
    "podcast": "flow",
    "episode": "Flow #123",
    "videoId": "abc123",
    "thumbnail": "https://img.youtube.com/vi/abc123/maxresdefault.jpg",
    "link": "https://youtube.com/watch?v=abc123",
    "categories": ["tecnologia", "entrevista"]
  }
]
```

---

### 🔎 2. Filtrar episódios por podcast

**GET** `/api/filteredEpisodes?p=nomeDoPodcast`

#### Exemplo de requisição:

```bash
GET http://localhost:3000/api/filteredEpisodes?p=flow
```

#### Exemplo de resposta:

```json
[
  {
    "podcast": "flow",
    "episode": "Flow #123",
    "videoId": "abc123",
    "thumbnail": "https://img.youtube.com/vi/abc123/maxresdefault.jpg",
    "link": "https://youtube.com/watch?v=abc123",
    "categories": ["tecnologia", "entrevista"]
  }
]
```

---

## 🧪 Testando com Postman

### 📌 Passo a passo:

1. Abra o **Postman**
2. Clique em **New Request**
3. Configure:

#### ▶️ Listar episódios

- Método: `GET`
- URL:

```
http://localhost:3000/api/list
```

#### ▶️ Filtrar episódios

- Método: `GET`
- URL:

```
http://localhost:3000/api/filteredEpisodes?p=flow
```

4. Clique em **Send**
5. Veja a resposta JSON retornada pela API

---

## 🗂️ Estrutura de Pastas

```bash
src/
│
├── controllers/       # Lógica de controle das rotas
├── services/          # Regras de negócio
├── models/            # Tipagens (interfaces/types)
├── utils/             # Funções auxiliares
├── data/              # JSON com dados dos podcasts
└── server.ts          # Inicialização do servidor HTTP
```

---

## 🧩 Modelo de Dados

```typescript
{
  podcast: string,
  episode: string,
  videoId: string,
  thumbnail: string,
  link: string,
  categories: string[]
}
```

---

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
```

---

## 👨‍💻 Autor

**Erick Campos**

---

## 🙌 Créditos

Projeto desenvolvido com base no curso:

- **Jornada para o Futuro - Node JS**
- Instrutor: **Felipe Aguiar**
- Plataforma: **DIO (Digital Innovation One)**

---

## 🤝 Contribuição

Contribuições são sempre bem-vindas!

1. Faça um fork do projeto
2. Crie uma branch:

```bash
git checkout -b minha-feature
```

3. Commit suas mudanças:

```bash
git commit -m 'Minha nova feature'
```

4. Push:

```bash
git push origin minha-feature
```

5. Abra um Pull Request 🚀

---

## 📄 Licença

Este projeto está sob a licença **MIT**.

---
