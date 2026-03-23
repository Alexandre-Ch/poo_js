class Animal {
  constructor(name) {
    if (this.constructor === Animal) {
      throw new Error("Classe abstrata 'Animal' não pode ser instanciada diretamente");
    }
    this.name = name;
  }

  speak() {
    throw new Error("Método abstrato 'speak' deve ser implementado pelas subclasses");
  }
}

module.exports = Animal;