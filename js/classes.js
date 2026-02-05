export class Categoria {
    // Encapsulamento com campos privados.
    #nome;
    #valor;
    constructor(nome) {
        this.#nome = nome;
        this.#valor = 0;
    }
    // Uso de Getters.
    get nome() {
        return this.#nome;
    }
    get valor() {
        return this.#valor;
    }
    // Manipulação do estado.
    adicionarValor(valor) {
        this.#valor += parseFloat(valor);
    }
}

export class listaGastosPorCategoria {
    #categorias;
    // Rest Operator
    constructor(...categorias) {
        this.#categorias = categorias;
    }
    get categorias() {
        return this.#categorias;
    }

    obterCategoriaPorNome(nome) {
        // Programação funcional.
        return this.#categorias.find((categoria) => categoria.nome == nome);
    }

    obterTotal() {
        // Redução de dados com o Reduce.
        return this.#categorias.reduce((total, categoria) => total + categoria.valor, 0);
    }

}