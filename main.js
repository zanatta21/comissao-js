const calculaComissao = require("./calculaComissao");

const valorVenda = 12000;

const valorComissao = calculaComissao(valorVenda);

console.log("Valor da venda: R$ " + valorVenda.toFixed(2));
console.log("Valor da comissão: R$ " + valorComissao.toFixed(2));