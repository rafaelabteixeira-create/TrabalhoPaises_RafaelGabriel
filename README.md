# World Collection
 
## 1. Tema da aplicação
 
A World Collection é uma aplicação web desenvolvida para gerir uma coleção de países de todo o mundo, permitindo consultar países, pesquisar pelo nome, filtrar por continente, adicionar novos países e remover países existentes.
 
### Tecnologias utilizadas
 
Frontend: React + Vite
 
Backend: Node.js + Express
 
Comunicação: API REST utilizando Fetch
 
Dados: JSON
 
Controlo de versões: Git + GitHub
 
### Elementos do grupo e distribuição de tarefas
 
Gabriel: Desenvolvimento do servidor (Express), API e gestão dos dados
Rafael: Desenvolvimento do cliente (React), interface, pesquisa e filtros
 
### Distribuição das funcionalidades
 
| Funcionalidade                     | Responsável |
|--------------------------------|--------------|
| Consultar países                   | Gabriel        |
| Adicionar países                   | Gabriel        |
| Apagar países                       | Gabriel        |
| Pesquisar países pelo nome | Rafael          |
| Filtrar por continente           | Rafael          |
| Interface e navegação          | Rafael          |
 
---
 
## 2. Instalação e execução
 
### Requisitos
 
Para executar o projeto são necessários:
 
- Node.js
- npm
- Git
 
## Como instalar e executar a aplicação
 
### 1. Clonar o repositório
 
Abre o terminal e executa:
 
bash:
git clone URL_DO_REPOSITORIO

 
Depois, entras na pasta do projeto:
 
bash:
cd TrabalhoPaises_RafaelGabriel

 
### 2. Instalar e iniciar o servidor (Backend)
 
Abre um terminal e entra na pasta "server":
 
bash:
cd server

 
Instala as dependências necessárias:
 
bash:
npm install

 
O comando "npm install" lê o ficheiro "package.json" e instala automaticamente as bibliotecas que o servidor precisa, guardando-as na pasta "node_modules".
 
Depois, inicias o servidor:
 
bash:
npm run dev

 
O servidor ficará a funcionar em http://localhost:3000 .
 
### 3. Instalar e iniciar a aplicação (Frontend)
 
Abre um segundo terminal no VS Code e entra na pasta do frontend:
 
bash:
cd TrabalhoPaises_RafaelGabriel/client

 
Instala as dependências do frontend:
 
bash:
npm install

 
Este comando instala as bibliotecas necessárias para executar o React e o Vite.
 
Depois, inicia a aplicação:
 
bash:
npm run dev

 
O Vite irá apresentar um endereço local, normalmente http://localhost:5173 .
 
### 4. Aceder à aplicação
 
Abre o endereço apresentado pelo Vite no navegador.
 
Nota: É necessário manter os dois terminais abertos enquanto utiliza a aplicação:
- Primeiro terminal: mantém o servidor Backend (Express) ativo.
- Segundo terminal: mantém a aplicação Frontend (React + Vite) ativa.
 
Para parar qualquer um dos processos, utiliza "Ctrl + C" no respetivo terminal.

## Avaliação do Gabriel

O meu colega Gabriel, sendo encarregue da parte do servidor conseguiu implementar várias funcionalidades mesmo estando doente. Colaborou comigo e debatemos ideas, por exemplo: adicionar uma nova página especifica para a criação e gestão de países.

## Avaliação do Rafael

O meu colega Rafael consegui-me ajudar bastante quando eu estava doente, e conseguiu fazer a sua parte perfeitamente. Quando estávamos a discutir ideias para a forma como criaríamos e apagaríamos países, o Rafael deixou-me escolher a opção que me sentia mais comfortável a fazer.