const Animal = require('./animal');

class Dog extends Animal {
  speak() {
    console.log(`${this.name} late`);
  }
}

module.exports = Dog;