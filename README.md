# 🏆 Oscar API - Node.js

> **Uma API RESTful completa e didática para gerenciar dados dos indicados ao Oscar!**  
> Construída com Node.js, Express e MySQL, perfeita para aprender desenvolvimento backend.

## ✨ **O que você vai aprender:**

- 🔗 Como conectar Node.js com MySQL
- 🛣️ Como criar rotas RESTful completas (CRUD)
- 🔄 Como converter dados entre frontend e backend
- 📋 Como implementar paginação e busca
- 🔒 Como fazer validações e tratamento de erros
- 🌐 Como servir um frontend junto com a API

---

## 🚀 **Como executar o projeto**

### **Passo 1: Instalar as dependências**
```bash
# Instala todas as bibliotecas necessárias
npm install
```

### **Passo 2: Configurar o banco de dados**

**2.1 - Criar o banco MySQL:**
```bash
# Execute este comando no terminal (MySQL deve estar instalado)
mysql -u root -p < data/indicados_ao_oscar.sql
```

**2.2 - Configurar as credenciais no arquivo `.env`:**
```env
# Configure com seus dados do MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=oscar_database
PORT=8080
```

### **Passo 3: Executar o servidor**
```bash
# Para desenvolvimento (reinicia automaticamente quando você alterar o código)
npm run dev

# Para produção
npm start
```

🎉 **Pronto!** Acesse: `http://localhost:8080`

---

## 📋 **Documentação Completa da API**

Nossa API possui **7 endpoints principais** que cobrem todas as operações CRUD:

### 🔍 **1. Listar Todas as Indicações**
```http
GET /api/indicacoes
```

**O que faz:** Retorna todos os indicados ao Oscar do banco de dados.  
**Usado por:** `GetData.html`

**📤 Exemplo de Resposta:**
```json
[
  {
    "idRegistro": 1,
    "anoFilmagem": 1927,
    "anoCerimonia": 1928,
    "edicaoCerimonia": 1,
    "categoria": "ACTOR",
    "nomeIndicado": "Richard Barthelmess",
    "nomeFilme": "The Noose",
    "vencedor": false
  },
  {
    "idRegistro": 2,
    "anoFilmagem": 2023,
    "anoCerimonia": 2024,
    "edicaoCerimonia": 96,
    "categoria": "BEST PICTURE",
    "nomeIndicado": "Christopher Nolan",
    "nomeFilme": "Oppenheimer",
    "vencedor": true
  }
]
```

---

### 👁️ **2. Buscar por ID Específico**
```http
GET /api/indicacoes/:id
```

**O que faz:** Busca um indicado específico pelo seu ID.  
**Usado por:** Funcionalidades de detalhamento e edição.

**📝 Exemplo:**
```http
GET /api/indicacoes/123
```

**📤 Resposta (sucesso):**
```json
{
  "idRegistro": 123,
  "anoFilmagem": 2023,
  "anoCerimonia": 2024,
  "edicaoCerimonia": 96,
  "categoria": "BEST ACTOR",
  "nomeIndicado": "Cillian Murphy",
  "nomeFilme": "Oppenheimer",
  "vencedor": true
}
```

**📤 Resposta (não encontrado):**
```json
{
  "message": "Indicação não encontrada"
}
```

---

### 🔎 **3. Buscar por Termo**
```http
GET /api/indicacoes/buscar/:termo
```

**O que faz:** Busca indicados por categoria, filme ou nome do indicado.  
**Usado por:** `GetParamData.html`

**📝 Exemplos:**
```http
GET /api/indicacoes/buscar/ACTOR        # Busca todos os atores
GET /api/indicacoes/buscar/Oppenheimer  # Busca pelo filme
GET /api/indicacoes/buscar/Murphy       # Busca pelo nome do indicado
```

---

### 📄 **4. Buscar com Paginação**
```http
GET /api/indicacoes/pagina/:pagina?limite=10
```

**O que faz:** Lista indicações divididas em páginas para melhor performance.  
**Usado por:** `GetDataPage.html`

**📝 Exemplos:**
```http
GET /api/indicacoes/pagina/1           # Primeira página (10 itens)
GET /api/indicacoes/pagina/2?limite=20 # Segunda página (20 itens)
```

**📤 Resposta:**
```json
{
  "dados": [
    {
      "idRegistro": 1,
      "anoFilmagem": 1927,
      // ... mais campos
    }
  ],
  "paginacao": {
    "paginaAtual": 1,
    "totalPaginas": 5,
    "totalItens": 50,
    "itensPorPagina": 10
  }
}
```

---

### ➕ **5. Criar Nova Indicação**
```http
POST /api/indicacoes
```

**O que faz:** Cria um novo registro de indicado ao Oscar.  
**Usado por:** `PostData.html`

**📥 Corpo da Requisição:**
```json
{
  "anoFilmagem": 2023,
  "anoCerimonia": 2024,
  "edicaoCerimonia": 96,
  "categoria": "BEST PICTURE",
  "nomeIndicado": "Christopher Nolan",
  "nomeFilme": "Oppenheimer",
  "vencedor": true
}
```

**✅ Campos Obrigatórios:**
- `anoFilmagem`
- `edicaoCerimonia` 
- `categoria`

**📤 Resposta (sucesso):**
```json
{
  "idRegistro": 12345,
  "anoFilmagem": 2023,
  "anoCerimonia": 2024,
  "edicaoCerimonia": 96,
  "categoria": "BEST PICTURE",
  "nomeIndicado": "Christopher Nolan",
  "nomeFilme": "Oppenheimer",
  "vencedor": true
}
```

---

### ✏️ **6. Atualizar Indicação**
```http
PUT /api/indicacoes/:id
```

**O que faz:** Atualiza um registro existente.  
**Usado por:** `UpdateData.html`

**📝 Exemplo:**
```http
PUT /api/indicacoes/123
```

**📥 Corpo da Requisição:** (mesmo formato do POST)

---

### 🗑️ **7. Deletar Indicação**
```http
DELETE /api/indicacoes/:id
```

**O que faz:** Remove um registro do banco de dados.  
**Usado por:** `DeleteData.html`

**📝 Exemplo:**
```http
DELETE /api/indicacoes/123
```

**📤 Resposta:**
```json
{
  "message": "Indicação deletada com sucesso"
}
```

---

## 🌐 **Interface Frontend Completa**

O projeto já vem com um **frontend completo** construído em HTML, CSS (Bootstrap) e JavaScript:

### **📄 Páginas Disponíveis:**

| Página | URL | O que faz | Endpoint usado |
|--------|-----|-----------|----------------|
| 🏠 **Home** | `/` | Página inicial de boas-vindas | - |
| 📋 **Listar** | `/GetData.html` | Mostra todos os indicados em uma tabela | `GET /api/indicacoes` |
| ➕ **Cadastrar** | `/PostData.html` | Formulário para adicionar novos indicados | `POST /api/indicacoes` |
| 📄 **Paginar** | `/GetDataPage.html` | Lista com paginação (10 por página) | `GET /api/indicacoes/pagina/:pagina` |
| 🔎 **Buscar** | `/GetParamData.html` | Busca por categoria, filme ou nome | `GET /api/indicacoes/buscar/:termo` |
| ✏️ **Atualizar** | `/UpdateData.html` | Formulário para editar indicados | `PUT /api/indicacoes/:id` |
| 🗑️ **Apagar** | `/DeleteData.html` | Interface para deletar indicados | `DELETE /api/indicacoes/:id` |

### **🎯 Exemplos de Uso da Interface:**

**1. Para listar indicados:**
- Acesse `http://localhost:8080/GetData.html`
- A página automaticamente carrega todos os dados da API
- Os dados são mostrados em uma tabela bonita com Bootstrap

**2. Para cadastrar um novo indicado:**
- Acesse `http://localhost:8080/PostData.html`
- Preencha o formulário com os dados do indicado
- Clique em "Cadastrar Indicado"
- A página mostra o resultado da operação

**3. Para buscar indicados:**
- Acesse `http://localhost:8080/GetParamData.html`
- Digite um termo (ex: "ACTOR", "Oppenheimer", "Murphy")
- Veja os resultados filtrados

---

## 🗄️ **Estrutura do Banco de Dados**

Nossa tabela `indicados_ao_oscar` possui esta estrutura:

```sql
CREATE TABLE indicados_ao_oscar (
  id_registro       INT PRIMARY KEY AUTO_INCREMENT,  -- ID único do registro
  ano_filmagem      INT NOT NULL,                     -- Ano em que o filme foi feito
  ano_cerimonia     INT,                              -- Ano em que a cerimônia aconteceu
  edicao_cerimonia  INT NOT NULL,                     -- Qual edição do Oscar (1ª, 2ª, etc.)
  categoria         VARCHAR(255) NOT NULL,            -- Categoria (ACTOR, ACTRESS, etc.)
  nome_indicado     VARCHAR(512),                     -- Nome da pessoa indicada
  nome_filme        VARCHAR(255) DEFAULT "Nome Padrão de um Filme", -- Título do filme
  vencedor          BOOLEAN NOT NULL                  -- true se ganhou, false se só foi indicado
);
```

**🔑 Campos obrigatórios para inserção:**
- `ano_filmagem` ✅
- `edicao_cerimonia` ✅ 
- `categoria` ✅

---

## 🛠️ **Tecnologias Utilizadas**

### **Backend:**
- 🟢 **Node.js** - Runtime JavaScript para servidor
- 🚀 **Express.js** - Framework web rápido e minimalista
- 🐬 **MySQL2** - Driver moderno para MySQL com suporte a Promises
- 🌐 **CORS** - Middleware para permitir requisições entre diferentes domínios
- 📁 **dotenv** - Carregamento seguro de variáveis de ambiente

### **Frontend:**
- 🎨 **Bootstrap 5** - Framework CSS responsivo
- ⚡ **JavaScript Vanilla** - Para interação com a API
- 📱 **HTML5** - Estrutura semântica das páginas

### **Banco de Dados:**
- 🗄️ **MySQL** - Sistema de gerenciamento de banco relacional

---

## 💻 **Exemplos de Código JavaScript**

### **1. Listar todas as indicações:**
```javascript
// Código usado no GetData.html
fetch('http://localhost:8080/api/indicacoes')
  .then(response => response.json())
  .then(data => {
    console.log('Indicações recebidas:', data);
    
    // Popula a tabela HTML
    const tabela = document.getElementById('tabelaResposta').getElementsByTagName('tbody')[0];
    tabela.innerHTML = '';
    
    data.forEach(item => {
      const row = tabela.insertRow();
      row.insertCell(0).textContent = item.idRegistro;
      row.insertCell(1).textContent = item.nomeFilme;
      row.insertCell(2).textContent = item.anoCerimonia;
      row.insertCell(3).textContent = item.categoria;
      row.insertCell(4).textContent = item.nomeIndicado;
      row.insertCell(5).textContent = item.vencedor ? 'Sim' : 'Não';
    });
  })
  .catch(error => console.error('Erro:', error));
```

### **2. Criar uma nova indicação:**
```javascript
// Código usado no PostData.html
const novaIndicacao = {
  anoFilmagem: 2023,
  anoCerimonia: 2024,
  edicaoCerimonia: 96,
  categoria: 'BEST ACTOR',
  nomeIndicado: 'Cillian Murphy',
  nomeFilme: 'Oppenheimer',
  vencedor: true
};

fetch('http://localhost:8080/api/indicacoes', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(novaIndicacao)
})
.then(response => response.json())
.then(data => {
  console.log('Indicação criada:', data);
  alert('Indicação criada com sucesso!');
})
.catch(error => {
  console.error('Erro:', error);
  alert('Erro ao criar indicação');
});
```

### **3. Buscar com paginação:**
```javascript
// Buscar a primeira página com 5 itens por página
fetch('http://localhost:8080/api/indicacoes/pagina/1?limite=5')
  .then(response => response.json())
  .then(result => {
    console.log('Dados da página:', result.dados);
    console.log('Info de paginação:', result.paginacao);
    
    // result.paginacao contém:
    // - paginaAtual: 1
    // - totalPaginas: 10 
    // - totalItens: 50
    // - itensPorPagina: 5
  });
```

### **4. Buscar por termo:**
```javascript
// Buscar todos os atores
fetch('http://localhost:8080/api/indicacoes/buscar/ACTOR')
  .then(response => response.json())
  .then(data => {
    console.log(`Encontrados ${data.length} atores`);
    data.forEach(ator => {
      console.log(`${ator.nomeIndicado} - ${ator.nomeFilme}`);
    });
  });
```

---

## 🎓 **Para Estudantes**

Este projeto é perfeito para aprender:

✅ **Como estruturar uma API REST completa**  
✅ **Como conectar Node.js com MySQL**  
✅ **Como fazer validações e tratamento de erros**  
✅ **Como implementar paginação e busca**  
✅ **Como criar um frontend que consome APIs**  
✅ **Como usar async/await com banco de dados**  
✅ **Como converter dados entre diferentes formatos**  
✅ **Como implementar todas as operações CRUD**

**💡 Dica:** Leia os comentários no arquivo `server.js` - eles explicam cada linha de código em detalhes!