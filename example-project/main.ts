import { Calculator } from "./src/calculator.ts";
import { UserService } from "./src/user.ts";

function main() {
  console.log("=== Calculator Demo ===");
  const calc = new Calculator();
  console.log("5 + 3 =", calc.add(5, 3));
  console.log("10 - 4 =", calc.subtract(10, 4));
  console.log("6 * 7 =", calc.multiply(6, 7));
  console.log("15 / 3 =", calc.divide(15, 3));

  console.log("\n=== User Service Demo ===");
  const userService = new UserService();

  const user1 = userService.createUser("Alice", "alice@example.com");
  const user2 = userService.createUser("Bob", "bob@example.com");

  console.log("Created users:", userService.getAllUsers());
  console.log("Get user by ID:", userService.getUser(user1.id));
}

if (import.meta.main) {
  main();
}
