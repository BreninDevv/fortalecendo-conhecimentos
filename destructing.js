const user = {
  name: "Breno",
  id: 12,
};

const { name, ...fakeUser } = user;

console.log(fakeUser);
