import { promises as fs } from 'fs';

// 1. Definindo a interface para o objeto de configuração
interface ServerConfig {
  port: number;
  debugMode: boolean;
}

async function carregarConfig(): Promise<void> {
  try {
    const dados = await fs.readFile('config.json', 'utf-8');
    const config: ServerConfig = JSON.parse(dados);

    console.log('Configuração carregada:');
    console.log(`Porta do servidor: ${config.port}`);
    console.log(`Modo Debug: ${config.debugMode}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error('Erro ao ler arquivo de configuração:', error.message);
    } else {
      console.error('Erro desconhecido ao ler arquivo de configuração.');
    }
  }
}

carregarConfig();