// Modularizão (ES Modules)
import { Categoria, listaGastosPorCategoria } from './classes.js';
import { valorNegativo, atualizaInterface } from './utils.js';
// POO
const gastosPorCategoria = new listaGastosPorCategoria(
    new Categoria("Alimentação"),
    new Categoria("Transporte"),
    new Categoria("Lazer"),
    new Categoria("Outros"),
);



// Manipulação do DOM.
const formulario = document.querySelector("form");
formulario.addEventListener("submit", (evento) => {
    // Prevenção do comportamento padrão.
    evento.preventDefault();


    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if (valorNegativo(valorInformado)) {
        alert("Valor inválido! O valor não pode ser negativo.");
        return;
    }
    const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
    categoria.adicionarValor(valorInformado);

    
    atualizaInterface(gastosPorCategoria);
    formulario.reset();
})




