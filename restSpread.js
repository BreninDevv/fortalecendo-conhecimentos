//rest

const numeros = [1, 2, 3, 4, 5, 6, 7];
const editNumeros = [...numeros, 8, 9, 10];

const usuario = {
  nome: "Breno",
  idade: 19,
};

const editUsuario = { ...usuario, idade: 18 };

function quantosNumerosQuiser(...numbers) {
  console.log(numbers.reduce((acc, total) => acc + total, 0));
}

const a = [1, 2];
const b = [3, 4];

const ajuntar = [...a, ...b];

const user = {
  name: "Anna",
  id: 17,
  senha: "123",
};

const withoutPassword = {
  ...user.name,
  ...user.id,
};

console.log(withoutPassword);
