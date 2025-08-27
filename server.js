// ===================================================
// 🏆 API DOS INDICADOS AO OSCAR - SERVER.JS
// ===================================================
// Este arquivo é o coração da nossa API! Aqui configuramos
// tudo que é necessário para conectar o frontend com o banco
// de dados MySQL de forma segura e eficiente.

// 📦 IMPORTAÇÃO DE MÓDULOS
// Aqui importamos todas as bibliotecas que vamos usar
const express = require('express');        // Framework web para criar nossa API
const mysql = require('mysql2/promise');   // Driver para conectar com MySQL (versão com Promises)
const cors = require('cors');              // Permite que o frontend faça requisições para nossa API
const path = require('path');              // Para trabalhar com caminhos de arquivos
require('dotenv').config();                // Carrega as variáveis do arquivo .env

// 🚀 CONFIGURAÇÃO INICIAL
const app = express();                     // Cria nossa aplicação Express
const PORT = process.env.PORT || 8080;     // Define a porta (usa a do .env ou 8080 como padrão)

// 🔧 MIDDLEWARES
// Os middlewares são como "filtros" que processam as requisições antes delas chegarem nas rotas
app.use(cors());                          // Permite requisições de outros domínios (CORS)
app.use(express.json());                  // Permite receber dados JSON no corpo das requisições
app.use(express.static('public'));        // Serve os arquivos estáticos da pasta public

// 🗄️ CONFIGURAÇÃO DO BANCO DE DADOS
// Aqui definimos como conectar com o MySQL usando as variáveis do arquivo .env
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',      // Endereço do servidor MySQL
    user: process.env.DB_USER || 'root',           // Usuário do banco
    password: process.env.DB_PASSWORD || '',       // Senha do banco
    database: process.env.DB_NAME || 'oscar_database'  // Nome do banco de dados
};

// 🔍 FUNÇÃO PARA TESTAR A CONEXÃO COM O BANCO
// Esta função verifica se conseguimos nos conectar ao MySQL
async function testConnection() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log('✅ Conectado ao banco MySQL com sucesso!');
        await connection.end();  // Fecha a conexão de teste
    } catch (error) {
        console.error('❌ Erro ao conectar ao banco:', error.message);
    }
}

// 🔄 FUNÇÃO PARA CONVERTER NOMES DOS CAMPOS DO BANCO PARA CAMELCASE
// O banco usa snake_case (nome_campo) mas o JavaScript usa camelCase (nomeCampo)
// Esta função faz a conversão do banco → frontend
function toCamelCase(obj) {
    return {
        idRegistro: obj.id_registro,           // id_registro → idRegistro
        anoFilmagem: obj.ano_filmagem,         // ano_filmagem → anoFilmagem
        anoCerimonia: obj.ano_cerimonia,       // ano_cerimonia → anoCerimonia
        edicaoCerimonia: obj.edicao_cerimonia, // edicao_cerimonia → edicaoCerimonia
        categoria: obj.categoria,              // categoria permanece igual
        nomeIndicado: obj.nome_indicado,       // nome_indicado → nomeIndicado
        nomeFilme: obj.nome_filme,             // nome_filme → nomeFilme
        vencedor: Boolean(obj.vencedor)        // Converte 1/0 para true/false
    };
}

// 🔄 FUNÇÃO PARA CONVERTER CAMELCASE PARA NOMES DOS CAMPOS DO BANCO
// Esta função faz a conversão contrária: frontend → banco
function fromCamelCase(obj) {
    return {
        ano_filmagem: obj.anoFilmagem,         // anoFilmagem → ano_filmagem
        ano_cerimonia: obj.anoCerimonia,       // anoCerimonia → ano_cerimonia
        edicao_cerimonia: obj.edicaoCerimonia, // edicaoCerimonia → edicao_cerimonia
        categoria: obj.categoria,              // categoria permanece igual
        nome_indicado: obj.nomeIndicado,       // nomeIndicado → nome_indicado
        nome_filme: obj.nomeFilme,             // nomeFilme → nome_filme
        // Para o vencedor, aceita tanto string quanto boolean e converte para 1/0
        vencedor: obj.vencedor === 'true' || obj.vencedor === true ? 1 : 0
    };
}

// ===================================================
// 🛣️ ROTAS DA API (ENDPOINTS)
// ===================================================
// Aqui definimos todas as rotas que nossa API vai responder.
// Cada rota corresponde a uma operação CRUD (Create, Read, Update, Delete)

// 📋 GET /api/indicacoes - LISTAR TODAS AS INDICAÇÕES
// Esta rota é chamada pelo GetData.html para mostrar todos os indicados
app.get('/api/indicacoes', async (req, res) => {
    try {
        // Conecta com o banco de dados
        const connection = await mysql.createConnection(dbConfig);
        
        // Executa a query para buscar todos os registros ordenados por ID decrescente (mais novos primeiro)
        const [rows] = await connection.execute('SELECT * FROM indicados_ao_oscar ORDER BY id_registro DESC');
        
        // Fecha a conexão para liberar recursos
        await connection.end();
        
        // Converte os nomes dos campos para camelCase e retorna como JSON
        const result = rows.map(row => toCamelCase(row));
        res.json(result);
    } catch (error) {
        console.error('Erro ao buscar indicações:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// 🔍 GET /api/indicacoes/:id - BUSCAR UMA INDICAÇÃO ESPECÍFICA
// Esta rota busca um indicado específico pelo seu ID
// Exemplo: GET /api/indicacoes/123 busca o indicado com id_registro = 123
app.get('/api/indicacoes/:id', async (req, res) => {
    try {
        // Pega o ID dos parâmetros da URL
        const { id } = req.params;
        
        const connection = await mysql.createConnection(dbConfig);
        
        // Usa ? como placeholder para evitar SQL injection
        const [rows] = await connection.execute('SELECT * FROM indicados_ao_oscar WHERE id_registro = ?', [id]);
        await connection.end();
        
        // Se não encontrou nenhum registro, retorna erro 404
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Indicação não encontrada' });
        }
        
        // Retorna apenas o primeiro (e único) resultado convertido para camelCase
        res.json(toCamelCase(rows[0]));
    } catch (error) {
        console.error('Erro ao buscar indicação:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// 🔎 GET /api/indicacoes/buscar/:termo - BUSCAR POR TERMO
// Esta rota é usada pelo GetParamData.html para buscar indicados
// Busca em categoria, nome_filme e nome_indicado
// Exemplo: GET /api/indicacoes/buscar/ACTOR busca todos os atores
app.get('/api/indicacoes/buscar/:termo', async (req, res) => {
    try {
        // Pega o termo de busca da URL
        const { termo } = req.params;
        
        const connection = await mysql.createConnection(dbConfig);
        
        // Query que busca o termo em 3 campos diferentes usando LIKE
        const query = `
            SELECT * FROM indicados_ao_oscar 
            WHERE categoria LIKE ? OR nome_filme LIKE ? OR nome_indicado LIKE ?
            ORDER BY id_registro DESC
        `;
        
        // Adiciona % antes e depois do termo para busca parcial
        const searchTerm = `%${termo}%`;
        
        // Executa a query passando o termo 3 vezes (uma para cada campo)
        const [rows] = await connection.execute(query, [searchTerm, searchTerm, searchTerm]);
        await connection.end();
        
        // Converte todos os resultados para camelCase
        const result = rows.map(row => toCamelCase(row));
        res.json(result);
    } catch (error) {
        console.error('Erro ao buscar indicações:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// 📄 GET /api/indicacoes/pagina/:pagina - PAGINAÇÃO
// Esta rota é usada pelo GetDataPage.html para mostrar resultados paginados
// Exemplo: GET /api/indicacoes/pagina/1?limite=10 mostra os primeiros 10 registros
app.get('/api/indicacoes/pagina/:pagina', async (req, res) => {
    try {
        // Pega o número da página da URL (padrão: página 1)
        const pagina = parseInt(req.params.pagina) || 1;
        
        // Pega o limite de itens por página da query string (padrão: 10)
        const itensPorPagina = parseInt(req.query.limite) || 10;
        
        // Calcula quantos registros pular (offset)
        const offset = (pagina - 1) * itensPorPagina;
        
        const connection = await mysql.createConnection(dbConfig);
        
        // Primeiro, conta o total de registros para calcular quantas páginas existem
        const [countResult] = await connection.execute('SELECT COUNT(*) as total FROM indicados_ao_oscar');
        const totalItens = countResult[0].total;
        const totalPaginas = Math.ceil(totalItens / itensPorPagina);  // Arredonda para cima
        
        // Depois busca apenas os registros da página atual usando LIMIT e OFFSET
        const [rows] = await connection.execute(
            'SELECT * FROM indicados_ao_oscar ORDER BY id_registro DESC LIMIT ? OFFSET ?',
            [itensPorPagina, offset]
        );
        await connection.end();
        
        // Retorna os dados junto com informações de paginação
        const result = {
            dados: rows.map(row => toCamelCase(row)),  // Os registros da página atual
            paginacao: {                               // Informações úteis para o frontend
                paginaAtual: pagina,
                totalPaginas: totalPaginas,
                totalItens: totalItens,
                itensPorPagina: itensPorPagina
            }
        };
        
        res.json(result);
    } catch (error) {
        console.error('Erro ao buscar indicações paginadas:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// ➕ POST /api/indicacoes - CRIAR NOVA INDICAÇÃO
// Esta rota é usada pelo PostData.html quando o usuário preenche o formulário
// Recebe os dados em JSON e cria um novo registro no banco
app.post('/api/indicacoes', async (req, res) => {
    try {
        // Converte os dados do frontend (camelCase) para formato do banco (snake_case)
        const data = fromCamelCase(req.body);
        
        // ✅ VALIDAÇÃO DOS CAMPOS OBRIGATÓRIOS
        // Verifica se os campos essenciais foram enviados
        const requiredFields = ['ano_filmagem', 'edicao_cerimonia', 'categoria'];
        for (let field of requiredFields) {
            if (!data[field]) {
                return res.status(400).json({ message: `Campo ${field} é obrigatório` });
            }
        }
        
        const connection = await mysql.createConnection(dbConfig);
        
        // Query SQL para inserir um novo registro
        const query = `
            INSERT INTO indicados_ao_oscar 
            (ano_filmagem, ano_cerimonia, edicao_cerimonia, categoria, nome_indicado, nome_filme, vencedor) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        
        // Array com os valores para inserir (usando placeholders ? para segurança)
        const values = [
            data.ano_filmagem,                              // Ano obrigatório
            data.ano_cerimonia || null,                     // Pode ser null
            data.edicao_cerimonia,                          // Edição obrigatória  
            data.categoria,                                 // Categoria obrigatória
            data.nome_indicado || null,                     // Pode ser null
            data.nome_filme || 'Nome Padrão de um Filme',   // Usa valor padrão se vazio
            data.vencedor                                   // true/false convertido para 1/0
        ];
        
        // Executa a inserção e pega o ID do novo registro
        const [result] = await connection.execute(query, values);
        
        // Busca o registro recém-criado para retornar os dados completos
        const [newRecord] = await connection.execute('SELECT * FROM indicados_ao_oscar WHERE id_registro = ?', [result.insertId]);
        await connection.end();
        
        // Retorna o novo registro com status 201 (Created)
        res.status(201).json(toCamelCase(newRecord[0]));
    } catch (error) {
        console.error('Erro ao criar indicação:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// ✏️ PUT /api/indicacoes/:id - ATUALIZAR INDICAÇÃO EXISTENTE
// Esta rota é usada pelo UpdateData.html para modificar um registro
// Exemplo: PUT /api/indicacoes/123 atualiza o indicado com ID 123
app.put('/api/indicacoes/:id', async (req, res) => {
    try {
        // Pega o ID do registro a ser atualizado
        const { id } = req.params;
        
        // Converte os dados do frontend para formato do banco
        const data = fromCamelCase(req.body);
        
        const connection = await mysql.createConnection(dbConfig);
        
        // ✅ VERIFICA SE O REGISTRO EXISTE
        // Antes de tentar atualizar, confirma que o registro existe
        const [existing] = await connection.execute('SELECT * FROM indicados_ao_oscar WHERE id_registro = ?', [id]);
        if (existing.length === 0) {
            await connection.end();
            return res.status(404).json({ message: 'Indicação não encontrada' });
        }
        
        // Query SQL para atualizar o registro
        const query = `
            UPDATE indicados_ao_oscar 
            SET ano_filmagem = ?, ano_cerimonia = ?, edicao_cerimonia = ?, 
                categoria = ?, nome_indicado = ?, nome_filme = ?, vencedor = ?
            WHERE id_registro = ?
        `;
        
        // Array com os novos valores + o ID no final
        const values = [
            data.ano_filmagem,
            data.ano_cerimonia || null,
            data.edicao_cerimonia,
            data.categoria,
            data.nome_indicado || null,
            data.nome_filme || 'Nome Padrão de um Filme',
            data.vencedor,
            id  // ID vai no WHERE da query
        ];
        
        // Executa a atualização
        await connection.execute(query, values);
        
        // Busca o registro atualizado para retornar os dados atuais
        const [updatedRecord] = await connection.execute('SELECT * FROM indicados_ao_oscar WHERE id_registro = ?', [id]);
        await connection.end();
        
        // Retorna o registro atualizado
        res.json(toCamelCase(updatedRecord[0]));
    } catch (error) {
        console.error('Erro ao atualizar indicação:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// 🗑️ DELETE /api/indicacoes/:id - DELETAR INDICAÇÃO
// Esta rota é usada pelo DeleteData.html para remover um registro
// Exemplo: DELETE /api/indicacoes/123 remove o indicado com ID 123
app.delete('/api/indicacoes/:id', async (req, res) => {
    try {
        // Pega o ID do registro a ser deletado
        const { id } = req.params;
        
        const connection = await mysql.createConnection(dbConfig);
        
        // ✅ VERIFICA SE O REGISTRO EXISTE
        // Não podemos deletar algo que não existe!
        const [existing] = await connection.execute('SELECT * FROM indicados_ao_oscar WHERE id_registro = ?', [id]);
        if (existing.length === 0) {
            await connection.end();
            return res.status(404).json({ message: 'Indicação não encontrada' });
        }
        
        // Executa a deleção
        await connection.execute('DELETE FROM indicados_ao_oscar WHERE id_registro = ?', [id]);
        await connection.end();
        
        // Retorna mensagem de sucesso
        res.json({ message: 'Indicação deletada com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar indicação:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// ===================================================
// 🌐 ROTA PARA SERVIR O FRONTEND
// ===================================================

// 🏠 GET / - PÁGINA INICIAL
// Quando alguém acessa http://localhost:8080/, serve o arquivo index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ===================================================
// 🚀 INICIALIZAÇÃO DO SERVIDOR
// ===================================================

// Inicia o servidor na porta configurada
app.listen(PORT, async () => {
    console.log('='.repeat(50));
    console.log('🏆 API DOS INDICADOS AO OSCAR');
    console.log('='.repeat(50));
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📁 Frontend disponível em: http://localhost:${PORT}`);
    console.log(`🔗 API disponível em: http://localhost:${PORT}/api/indicacoes`);
    console.log('='.repeat(50));
    console.log('📋 Endpoints disponíveis:');
    console.log('   GET    /api/indicacoes           - Lista todos');
    console.log('   GET    /api/indicacoes/:id       - Busca por ID');  
    console.log('   GET    /api/indicacoes/buscar/:termo - Busca por termo');
    console.log('   GET    /api/indicacoes/pagina/:pagina - Paginação');
    console.log('   POST   /api/indicacoes           - Criar novo');
    console.log('   PUT    /api/indicacoes/:id       - Atualizar');
    console.log('   DELETE /api/indicacoes/:id       - Deletar');
    console.log('='.repeat(50));
    
    // Testa a conexão com o banco quando o servidor inicia
    await testConnection();
});