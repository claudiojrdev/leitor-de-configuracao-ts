import { promises as fs } from 'fs';

const fs = require('fs').promises;
async function carregarConfig() {
    try {
        const dados = await fs.readFile('config.json', 'utf-8');
        const config = JSON.parse(dados);
        console.log("Configuração carregada:");
        console.log(`Porta do servidor: ${config.port}`);
        console.log(`Modo Debug: ${config.debugMode}`);
    } catch (error) {
        console.error("Erro ao ler arquivo de configuração:", error);
    }
}
carregarConfig()
