const verificaComissao = require("./verificaComissao");

function calculaComissao(valorVenda) {
    const percentual = verificaComissao(valorVenda);
    return valorVenda * percentual;
}

module.exports = calculaComissao;