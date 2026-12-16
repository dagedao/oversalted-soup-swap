// Rescue plan for an oversalted vegetable soup, guests in twenty minutes.
// The salty broth is saved, not wasted: it seasons a future pot.
// No potato trickery here; only dilution actually removes saltiness.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "1. Ladle 2 cups of salty broth into a jar (freeze it later as seasoning stock); stir in 2 cups hot water. Simmer 5 minutes.",
  "2. Add 1 cup frozen peas or grated carrot, 1 teaspoon lemon juice or vinegar, 1/2 teaspoon sugar, and 1 tablespoon olive oil or cream. Simmer 3 minutes; taste.",
  "3. Still salty? Swap 1 more cup of broth for hot water. Serve over unsalted rice or with plain bread.",
  "Why it works: dilution truly lowers the salt concentration, while acid, sweetness, and fat rebalance how salty each spoonful tastes.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan + "\n", "utf8");
console.log(plan);
