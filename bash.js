import bcrypt from "bcrypt";

bcrypt.hash("Madhu123", 10).then(hash => {
  console.log(hash);
});
