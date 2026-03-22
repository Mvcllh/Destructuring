// №1
const user = {
  id: 1,
  name: 'Айнура',
  age: 22,
  city: 'Bishkek',
  skills: ['JS', 'HTML', 'CSS'],
};

const numbers = [10, 20, 30, 40, 50];

const { name: username, age, city, skills, isAdmin = false } = user;
console.log(username, age, city, skills);
console.log('isAdmin:', isAdmin);


const { name, ...restUser } = user;
console.log('Name:', name);
console.log('restUser:', restUser);


const [first, second, ...others] = numbers;
console.log('First:', first, 'Second:', second, 'Others:', others);


const updatedUser = {
  ...user,
  city: 'Osh',
  status: 'active'
};
console.log('updatedUser:', updatedUser);


// №2

// Часть A
function sumAll(...args) {
  return args.reduce((sum, current) => sum + current, 0);
}


console.log(sumAll(1, 2, 3));       
console.log(sumAll(5, 10, 15, 20));


// Часть B
const a = [1, 2, 3];
const b = [4, 5];
const c = [6, 7, 8];

const allNumbers = [...a, ...b, ...c];
console.log('allNumbers:', allNumbers);


// Часть C
const person = { name: 'Timur', age: 25, city: 'Bishkek' };

function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}
printUser(person);


// Часть D
const product = { id: 1, title: 'iPhone', price: 500, currency: 'USD' };
const changes = { price: 450, currency: 'EUR' };

function updateProduct(product, changes) {
  return { ...product, ...changes };
}

const updated = updateProduct(product, changes);
console.log('Updated product:', updated);
