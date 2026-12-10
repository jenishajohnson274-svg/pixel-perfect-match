// Rebuilds the AI Assistant's knowledge base file from the site's own recipe data.
// Run after changing recipes in public/fridgechef/script.js:  bun scripts/build-kb.mjs
// The server re-embeds any changed chunk automatically on the next chat request.
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../public/fridgechef/script.js", import.meta.url), "utf8");

function extractLiteral(name, open, close) {
  const start = src.indexOf(`const ${name} = ${open}`);
  if (start < 0) throw new Error(`${name} not found in script.js`);
  let i = src.indexOf(open, start);
  let depth = 0;
  let quote = null;
  for (let j = i; j < src.length; j += 1) {
    const ch = src[j];
    if (quote) {
      if (ch === "\\") j += 1;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (ch === open) depth += 1;
    else if (ch === close) {
      depth -= 1;
      if (depth === 0) return src.slice(i, j + 1);
    }
  }
  throw new Error(`${name} literal is not closed`);
}

const recipes = new Function(`return ${extractLiteral("RECIPES", "[", "]")};`)();
const aliases = new Function(`return ${extractLiteral("INGREDIENT_ALIASES", "{", "}")};`)();

const documents = recipes.map((r) => {
  const total = (r.prepTime ?? 0) + (r.cookTime ?? 0);
  const content = [
    `Recipe: ${r.name}`,
    `Categories: ${r.categories.join(", ")}`,
    `Description: ${r.description}`,
    `Prep time: ${r.prepTime} min. Cook time: ${r.cookTime} min. Total: ${total} min. Servings: ${r.servings}. Difficulty: ${r.difficulty}. Estimated cost: ₹${r.estimatedCost}.`,
    `Ingredients: ${r.ingredients.map((i) => `${i.name} (${i.amount})`).join("; ")}`,
    `Instructions: ${r.instructions.map((s, n) => `${n + 1}. ${s}`).join(" ")}`,
  ].join("\n");
  return {
    source_key: `recipe:${r.id}`,
    doc_type: "recipe",
    title: r.name,
    content,
    metadata: {
      recipe_id: r.id,
      categories: r.categories,
      total_time: total,
      difficulty: r.difficulty,
      estimated_cost: r.estimatedCost,
      ingredients: r.ingredients.map((i) => i.name),
    },
  };
});

const groups = {};
for (const [alias, canonical] of Object.entries(aliases)) {
  if (alias === canonical) continue;
  (groups[canonical] ??= []).push(alias);
}
documents.push({
  source_key: "site:ingredient-aliases",
  doc_type: "ingredient_info",
  title: "Ingredient names FridgeChef treats as the same",
  content:
    "FridgeChef treats these ingredient names as the same ingredient when matching fridge items to recipes:\n" +
    Object.entries(groups)
      .map(([canonical, list]) => `${canonical}: also called ${list.join(", ")}`)
      .join("\n"),
  metadata: {},
});

documents.push({
  source_key: "site:features",
  doc_type: "site_info",
  title: "How FridgeChef works",
  content: [
    "FridgeChef (What's in My Fridge?) helps you manage your fridge ingredients, track expiry dates, reduce food waste, and discover recipes with ingredients you already have.",
    "My Fridge: add, update, and organize the ingredients you currently have at home, with quantity, category and expiry date.",
    "Find Recipes: match recipes to your fridge inventory or explore by meal type and cooking time.",
    "Expiry Tracker: real-time freshness tracking based on your ingredient expiry dates, with rescue recipes for items expiring soon.",
    "Favourites: quick access to the recipes you love and cook on repeat.",
    "Budget Meals: wholesome, flavorful meals with transparent estimated ingredient costs.",
    "Profile: customize your cooking preferences (diet, servings, budget per meal) and manage your local browser storage.",
    "Surprise Me: the button in the header picks a random recipe.",
  ].join("\n"),
  metadata: {},
});

writeFileSync(
  new URL("../src/lib/fridgechef-kb.json", import.meta.url),
  JSON.stringify({ documents }, null, 1) + "\n",
);
console.log(`Wrote ${documents.length} knowledge base chunks`);
