const inputCep = document.getElementById('cep');
const botao = document.getElementById('Consulta');
const status = document.getElementById('status');
const resultado = document.getElementById('resultado');

const campos = {
    logradouro: document.getElementById('logradouro'),
    bairro: document.getElementById('bairro'),
    cidade: document.getElementById('cidade'),
    estado: document.getElementById('estado'),
};

function mostrarStatus(mensagem, tipo){
    status.textContent = mensagem;
    status.className = tipo;
}

function limparResultado() {
    resultado.hidden = true;
    Object.values(campos).forEach((el)=> {
        el.textContent = '';
    }); 
}

async function consultarCep(){
    const cep = inputCep.value.trim();

    if(cep === ''){
        limparResultado();
        mostrarStatus('Informe um CEP', 'erro');
        return;
    }
    limparResultado();
    mostrarStatus('Carregando', 'carregando')
    botao.disabled = true;

    try {
        const response = await fetch(`/api/cep/${encodeURIComponent(cep)}`);
        const dados = await response.json();

        if(!response.ok){
            throw new Error(dados.erro || "Erro ao consultar o Cep");
        }

        campos.logradouro.textContent = dados.logradouro || '-';
        campos.bairro.textContent = dados.bairro || '-';
        campos.cidade.textContent = dados.cidade;
        campos.estado.textContent = dados.estado;

        resultado.hidden = false;

        mostrarStatus('Endereço Encontrado', 'sucesso');
    } catch (error) {
        if(error instanceof TypeError) {
            mostrarStatus('Não foi possivel conectar ao servidor', 'erro');
        } else {
            mostrarStatus(error.message, 'erro');
        }
    } finally {
        botao.disabled = false;
    } 
}

botao.addEventListener('click', consultarCep);

inputCep.addEventListener('keydown', (evento) => {
    if(evento.key === 'Enter' && !botao.disabled) {
        consultarCep();
    }
});