const Dog = require('./dog');

const Cat = require('./cat');

const dog1 = new Dog('Rex');

const dog2 = new Dog('Buddy');

const cat1 = new Cat('Whiskers');

console.log('Instâncias criadas:');

dog1.speak();

dog2.speak();

cat1.speak();