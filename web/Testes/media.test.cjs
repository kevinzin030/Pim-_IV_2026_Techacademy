const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Carrega o arquivo original da aplicação.
const arquivo = path.join(
    __dirname,
    '../js/professor/notas-professor-api.js'
);

const codigo = fs.readFileSync(arquivo, 'utf8');

// Isola a execução das dependências do navegador.
const contexto = {
    window: { addEventListener() { } },
    document: { addEventListener() { } }
};

vm.createContext(contexto);

// Expõe a função original somente no ambiente de teste.
vm.runInContext(
    codigo.replace(
        /\}\)\(\);\s*$/,
        'globalThis.calcularMedia = calcularMedia; })();'
    ),
    contexto
);

// Compara a média calculada com o resultado esperado.
test('Calcula a média ponderada corretamente', () => {
    const media = contexto.calcularMedia(8, 6, 9, 7);

    assert.equal(media, 7.5);

    console.log(
        `Média esperada: 7.50 | Média obtida: ${media.toFixed(2)}`
    );
});