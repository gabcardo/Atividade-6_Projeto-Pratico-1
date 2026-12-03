const express = require('express');
const router = express.Router();
const TIMEOUT_MS = 5000;

router.get('/:cep', async (req,res) =>{
    const cep = req.params.cep.replace('-', '');

    if (!/^\d{8}$/.test(cep)) {
        return res.status(400).json({erro: "CEP não é válido. Informe 8 dígitos"});
    }

    try{
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        const response = await fetch(url, {
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });

        if(!response.ok){
            return res
            .status(502)
            .json({erro: "Erro ao consultar o serviço de CEP"});
        }

        const dados = await response.json();

        if(dados.erro) {
            return res.status(404).json({erro: "CEP não encontrado"});
        }

        return res.status(200).json({
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf,
        });
    } catch (error) {
        if (error.name === 'TimeoutError' || error.name === 'AbortError'){
            return res.status(504).json({erro:'Tempo de resposta excedido'});
        }
    
    if (error instanceof TypeError){
        return res
        .status(504)
        .json({erro: "Não foi possível acessar o serviço de CEP"});
    }
    console.error(error);
    return res.status(500).json({erro: "Erro interno ao consultar CEP"});
    }
});
module.exports = router;
