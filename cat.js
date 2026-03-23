const Animal = require('./animal');

class Cat extends Animal {
  speak() {
    console.log(`${this.name} mia`);
  }
}

module.exports = Cat;