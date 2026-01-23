function salve(salve) {
  return (nome) => {
    console.log(salve + nome);
  };
}

const bomdia = salve("Bom dia!");
const boanoite = salve("Boa noite!");

bomdia("Breno");
