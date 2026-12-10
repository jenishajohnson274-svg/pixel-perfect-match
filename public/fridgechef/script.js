(() => {
  "use strict";

  /* ==================== ICONS (food illustrations + inline SVG for controls) ==================== */
  const ICONS = {
    catVeg: '<img src="/fridgechef/assets/food/carrot.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catFruit: '<img src="/fridgechef/assets/food/red_apple.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catDairy: '<img src="/fridgechef/assets/food/glass_of_milk.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catGrain: '<img src="/fridgechef/assets/food/sheaf_of_rice.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catEgg: '<img src="/fridgechef/assets/food/egg.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catMeat: '<img src="/fridgechef/assets/food/poultry_leg.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catSpice: '<img src="/fridgechef/assets/food/hot_pepper.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catOther: '<img src="/fridgechef/assets/food/jar.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    catDefault: '<img src="/fridgechef/assets/food/basket.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    expiry: '<img src="/fridgechef/assets/food/alarm_clock.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    emptySprout: '<img src="/fridgechef/assets/food/seedling.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    emptyDone: '<img src="/fridgechef/assets/food/party_popper.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    check: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none"><path d="M20 6 9 17l-5-5"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>',
    heartOn: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none;color:#e11d48"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>',
    timer: '<img src="/fridgechef/assets/food/stopwatch.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    gauge: '<img src="/fridgechef/assets/food/cooking.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    utensils: '<img src="/fridgechef/assets/food/fork_and_knife_with_plate.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    star: '<img src="/fridgechef/assets/food/glowing_star.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    cost: '<img src="/fridgechef/assets/food/coin.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    party: '<img src="/fridgechef/assets/food/party_popper.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />',
    edit: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none"><path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="vertical-align:-0.125em;flex-shrink:0;pointer-events:none"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    dices: '<img src="/fridgechef/assets/food/game_die.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />'
  };

  /* ==================== CONSTANTS & STORAGE KEYS ==================== */
  const STORAGE_KEYS = {
    INGREDIENTS: "fridgechef_ingredients_v1",
    FAVOURITES: "fridgechef_favourites_v1",
    PROFILE: "fridgechef_profile_v1",
    CONTACT: "fridgechef_contact_v1",
    INIT: "fridgechef_initialized_v1"
  };

  const CATEGORY_EMOJIS = {
    "Vegetables": `${ICONS.catVeg}`,
    "Fruits": `${ICONS.catFruit}`,
    "Dairy Products": `${ICONS.catDairy}`,
    "Grains": `${ICONS.catGrain}`,
    "Eggs": `${ICONS.catEgg}`,
    "Meat": `${ICONS.catMeat}`,
    "Spices": `${ICONS.catSpice}`,
    "Others": `${ICONS.catOther}`
  };

  /* Each ingredient gets its own food illustration, matched by name; unknown names fall back to the category icon. */
  const FOOD_ICON_BASE = "/fridgechef/assets/food/";
  const INGREDIENT_ICON_RULES = [
    [/\b(?:sweet potato|yam)/, "roasted_sweet_potato"],
    [/\b(?:eggplant|brinjal|aubergine|baingan)/, "eggplant"],
    [/\b(?:pineapple)/, "pineapple"],
    [/\b(?:green apple)/, "green_apple"],
    [/\b(?:apple)/, "red_apple"],
    [/\b(?:banana|plantain)/, "banana"],
    [/\b(?:orange|tangerine|mandarin|clementine)/, "tangerine"],
    [/\b(?:mango)/, "mango"],
    [/\b(?:grape)/, "grapes"],
    [/\b(?:strawberr)/, "strawberry"],
    [/\b(?:watermelon)/, "watermelon"],
    [/\b(?:lemon|nimbu)/, "lemon"],
    [/\b(?:lime)/, "lime"],
    [/\b(?:peach|apricot)/, "peach"],
    [/\b(?:pear)/, "pear"],
    [/\b(?:cherr)/, "cherries"],
    [/\b(?:kiwi)/, "kiwi_fruit"],
    [/\b(?:coconut)/, "coconut"],
    [/\b(?:blueberr|berries|berry)/, "blueberries"],
    [/\b(?:melon|papaya)/, "melon"],
    [/\b(?:avocado)/, "avocado"],
    [/\b(?:olive oil|olive)/, "olive"],
    [/\b(?:ketchup|tomato)/, "tomato"],
    [/\b(?:potato|aloo)/, "potato"],
    [/\b(?:onion|shallot|scallion)/, "onion"],
    [/\b(?:carrot|gajar)/, "carrot"],
    [/\b(?:broccoli|cauliflower|gobi)/, "broccoli"],
    [/\b(?:coriander (powder|seed)|cumin|jeera|mustard seed|garam masala|masala|spice)/, "jar"],
    [/\b(?:coriander|cilantro|mint|pudina|parsley|basil|curry lea|dill|thyme|rosemary|oregano|herb)/, "herb"],
    [/\b(?:spinach|palak|cabbage|lettuce|kale|methi|greens|bok choy)/, "leafy_green"],
    [/\b(?:cucumber|zucchini|kheera)/, "cucumber"],
    [/\b(?:capsicum|bell pepper)/, "bell_pepper"],
    [/\b(?:chill?i|jalape|hot pepper)/, "hot_pepper"],
    [/\b(?:garlic|lahsun)/, "garlic"],
    [/\b(?:ginger|adrak|turmeric|haldi)/, "ginger_root"],
    [/\b(?:green bean|french bean|pea|matar)/, "pea_pod"],
    [/\b(?:corn|maize)/, "ear_of_corn"],
    [/\b(?:mushroom)/, "mushroom"],
    [/\b(?:peanut|groundnut)/, "peanuts"],
    [/\b(?:almond|cashew|walnut|pistachio|nut)/, "chestnut"],
    [/\b(?:lentil|dal|daal|chana|chickpea|rajma|bean)/, "beans"],
    [/\b(?:ice cream)/, "soft_ice_cream"],
    [/\b(?:paneer|cheese|tofu)/, "cheese_wedge"],
    [/\b(?:butter|ghee|margarine)/, "butter"],
    [/\b(?:yogh?urt|curd|dahi|raita)/, "bowl_with_spoon"],
    [/\b(?:milk|cream)/, "glass_of_milk"],
    [/\b(?:egg)/, "egg"],
    [/\b(?:croissant)/, "croissant"],
    [/\b(?:baguette)/, "baguette_bread"],
    [/\b(?:roti|chapati|paratha|naan|tortilla|pita)/, "flatbread"],
    [/\b(?:bread|toast|bun|loaf)/, "bread"],
    [/\b(?:pasta|spaghetti|macaroni|penne)/, "spaghetti"],
    [/\b(?:noodle|ramen|vermicelli)/, "steaming_bowl"],
    [/\b(?:oat|cereal|muesli|granola)/, "bowl_with_spoon"],
    [/\b(?:poha|flour|atta|besan|maida|wheat|semolina|suji|rava|barley|millet|quinoa)/, "sheaf_of_rice"],
    [/\b(?:rice)/, "cooked_rice"],
    [/\b(?:bacon|ham)/, "bacon"],
    [/\b(?:chicken|turkey|poultry)/, "poultry_leg"],
    [/\b(?:prawn|shrimp)/, "shrimp"],
    [/\b(?:fish|salmon|tuna|sardine)/, "fish"],
    [/\b(?:mutton|beef|lamb|pork|meat|steak|sausage)/, "cut_of_meat"],
    [/\b(?:salt|pepper)/, "salt"],
    [/\b(?:honey|jaggery|syrup)/, "honey_pot"],
    [/\b(?:chocolate|cocoa)/, "chocolate_bar"],
    [/\b(?:coffee)/, "hot_beverage"],
    [/\b(?:tea|chai)/, "teacup_without_handle"],
    [/\b(?:juice)/, "beverage_box"],
    [/\b(?:water)/, "droplet"],
    [/\b(?:oil)/, "olive"],
    [/\b(?:sugar|sauce|vinegar|pickle|jam|paste)/, "jar"]
  ];

  function foodIconImg(file) {
    return `<img src="${FOOD_ICON_BASE}${file}.svg" alt="" class="fc-food-icon" width="16" height="16" aria-hidden="true" style="width:1em;height:1em;vertical-align:-0.125em;flex-shrink:0;pointer-events:none" />`;
  }

  function getIngredientIcon(item, fallbackIcon) {
    const name = String((item && item.name) || "").toLowerCase();
    const rule = INGREDIENT_ICON_RULES.find(([pattern]) => pattern.test(name));
    if (rule) return foodIconImg(rule[1]);
    return CATEGORY_EMOJIS[item && item.category] || fallbackIcon;
  }

  const INGREDIENT_ALIASES = {
    "curd": "yogurt",
    "dahi": "yogurt",
    "capsicum": "bell pepper",
    "bell peppers": "bell pepper",
    "baby spinach": "spinach",
    "palak": "spinach",
    "green peas": "pea",
    "peas": "pea",
    "chickpea": "chickpea",
    "chickpeas": "chickpea",
    "chana": "chickpea",
    "tomatoes": "tomato",
    "potatoes": "potato",
    "onions": "onion",
    "carrots": "carrot",
    "eggs": "egg",
    "bananas": "banana",
    "apples": "apple",
    "lemons": "lemon",
    "cilantro": "coriander leaf",
    "coriander leaves": "coriander leaf",
    "coriander": "coriander leaf",
    "poha (flattened rice)": "poha",
    "flattened rice": "poha",
    "besan (gram flour)": "besan",
    "gram flour": "besan",
    "whole wheat flour": "wheat flour",
    "atta": "wheat flour",
    "rice": "basmati rice",
    "chicken": "chicken breast",
    "oil": "cooking oil",
    "vegetable oil": "cooking oil"
  };

  /* ==================== 24 SAMPLE RECIPES ==================== */
  const RECIPES = [
    {
      id: 1,
      name: "Creamy Palak Paneer",
      image: "/__l5e/assets-v1/3c61c39f-6086-42bb-9f21-dbabfca43c5f/recipe-palak-paneer.jpg",
      categories: ["Lunch", "Dinner", "Vegetarian", "Healthy Meals"],
      prepTime: 15,
      cookTime: 20,
      servings: 3,
      difficulty: "Medium",
      estimatedCost: 95,
      popular: true,
      description: "Silky blanched spinach simmered with garlic, warming spices, and golden cubes of soft paneer.",
      ingredients: [
        { name: "Spinach", amount: "250 g" },
        { name: "Paneer", amount: "200 g" },
        { name: "Onion", amount: "1 medium" },
        { name: "Tomato", amount: "2 medium" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Ginger", amount: "1 inch" },
        { name: "Cumin Seeds", amount: "1 tsp" },
        { name: "Turmeric Powder", amount: "1/2 tsp" },
        { name: "Garam Masala", amount: "1/2 tsp" },
        { name: "Milk", amount: "1/4 cup" },
        { name: "Cooking Oil", amount: "2 tbsp" }
      ],
      instructions: [
        "Wash spinach thoroughly and blanch in boiling water for 2 minutes, then transfer immediately to ice water to lock in bright green color.",
        "Blend the blanched spinach with ginger and half the garlic into a smooth puree.",
        "Heat cooking oil in a pan, add cumin seeds, chopped onion, and remaining garlic; sauté until golden.",
        "Add chopped tomatoes, turmeric, and salt; cook until tomatoes soften completely.",
        "Pour in the spinach puree and simmer on low heat for 5 minutes.",
        "Stir in milk, garam masala, and paneer cubes. Simmer 3 more minutes and serve warm."
      ]
    },
    {
      id: 2,
      name: "Mediterranean Avocado Egg Toast",
      image: "/__l5e/assets-v1/16f67038-ae4f-4dfc-8825-af4636ccb027/recipe-avocado-toast.jpg",
      categories: ["Breakfast", "Snacks", "Vegetarian", "Healthy Meals", "Quick Recipes"],
      prepTime: 5,
      cookTime: 8,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 85,
      popular: true,
      description: "Crisp toasted bread layered with zesty smashed avocado, juicy tomatoes, and soft-cooked eggs.",
      ingredients: [
        { name: "Bread", amount: "4 slices" },
        { name: "Eggs", amount: "2 pcs" },
        { name: "Avocado", amount: "1 ripe" },
        { name: "Tomato", amount: "1 medium" },
        { name: "Lemon", amount: "1/2 pc" },
        { name: "Black Pepper", amount: "1/2 tsp" },
        { name: "Olive Oil", amount: "1 tbsp" }
      ],
      instructions: [
        "Toast bread slices until crisp and golden brown.",
        "Mash avocado in a bowl with fresh lemon juice, a pinch of salt, and black pepper.",
        "Poach or fry the eggs in a little olive oil until whites are set and yolks remain creamy.",
        "Spread smashed avocado generously over each toast, top with diced tomatoes and eggs.",
        "Finish with cracked black pepper and a light drizzle of olive oil."
      ]
    },
    {
      id: 3,
      name: "Street-Style Vegetable Fried Rice",
      image: "/__l5e/assets-v1/448a2525-1e8f-420d-bd73-0a921d7b1c9f/recipe-fried-rice.jpg",
      categories: ["Lunch", "Dinner", "Vegetarian", "Quick Recipes"],
      prepTime: 10,
      cookTime: 12,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 55,
      popular: true,
      description: "High-flame tossed rice packed with crunchy carrots, bell peppers, green peas, and savory soy aroma.",
      ingredients: [
        { name: "Basmati Rice", amount: "2 cups cooked" },
        { name: "Carrot", amount: "1 medium" },
        { name: "Bell Pepper", amount: "1 medium" },
        { name: "Green Peas", amount: "1/2 cup" },
        { name: "Onion", amount: "1 small" },
        { name: "Garlic", amount: "3 cloves" },
        { name: "Soy Sauce", amount: "1.5 tbsp" },
        { name: "Cooking Oil", amount: "2 tbsp" },
        { name: "Black Pepper", amount: "1/2 tsp" }
      ],
      instructions: [
        "Finely dice onion, carrot, and bell pepper; mince the garlic.",
        "Heat oil in a wide wok or skillet over high heat and toss in garlic and onion for 45 seconds.",
        "Add diced carrot, bell pepper, and green peas; stir-fry 3 minutes until crisp-tender.",
        "Add cooled cooked rice, soy sauce, black pepper, and salt.",
        "Toss briskly for 3 minutes until grains are hot and lightly toasted, then serve."
      ]
    },
    {
      id: 4,
      name: "Spiced Masala Omelette & Toast",
      image: "/__l5e/assets-v1/90480209-b70f-42f1-8d13-ed70b5981dee/recipe-masala-omelette.jpg",
      categories: ["Breakfast", "Snacks", "Non-Vegetarian", "Quick Recipes"],
      prepTime: 5,
      cookTime: 7,
      servings: 1,
      difficulty: "Easy",
      estimatedCost: 35,
      popular: true,
      description: "Fluffy golden eggs whisked with crisp onions, tomatoes, green chili, and coriander alongside buttered toast.",
      ingredients: [
        { name: "Eggs", amount: "2 pcs" },
        { name: "Onion", amount: "1/2 small" },
        { name: "Tomato", amount: "1/2 small" },
        { name: "Green Chili", amount: "1 pc" },
        { name: "Coriander Leaves", amount: "2 tbsp" },
        { name: "Turmeric Powder", amount: "1/4 tsp" },
        { name: "Bread", amount: "2 slices" },
        { name: "Butter", amount: "1 tbsp" }
      ],
      instructions: [
        "Finely chop onion, tomato, green chili, and coriander leaves.",
        "Whisk eggs with turmeric, salt, and all chopped aromatics until frothy.",
        "Melt butter in a non-stick skillet over medium heat and toast bread slices lightly first.",
        "Pour in the egg mixture, swirl gently, and cook 2–3 minutes until golden underneath.",
        "Fold cleanly and serve hot with crisp buttered toast."
      ]
    },
    {
      id: 5,
      name: "Harvest Quinoa Buddha Bowl",
      image: "/__l5e/assets-v1/26f0bf8b-960a-4417-9b76-0f699d2ed5c7/recipe-buddha-bowl.jpg",
      categories: ["Lunch", "Dinner", "Vegetarian", "Healthy Meals"],
      prepTime: 15,
      cookTime: 20,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 95,
      popular: true,
      description: "A nourishing plant-powered bowl with fluffy quinoa, baby spinach, spiced chickpeas, and lemon dressing.",
      ingredients: [
        { name: "Quinoa", amount: "1 cup" },
        { name: "Spinach", amount: "100 g" },
        { name: "Chickpeas", amount: "1 cup cooked" },
        { name: "Cucumber", amount: "1/2 pc" },
        { name: "Tomato", amount: "1 medium" },
        { name: "Sweet Potato", amount: "1 medium" },
        { name: "Lemon", amount: "1 pc" },
        { name: "Olive Oil", amount: "2 tbsp" }
      ],
      instructions: [
        "Rinse quinoa and simmer in 2 cups salted water for 15 minutes until tender and fluffy.",
        "Cube sweet potato, toss with half the olive oil and salt, and roast or pan-sear until caramelized.",
        "Warm chickpeas in a pan with a pinch of spice until lightly crisped.",
        "Arrange fresh spinach, sliced cucumber, tomatoes, quinoa, sweet potato, and chickpeas in bowls.",
        "Whisk lemon juice with remaining olive oil and drizzle evenly before serving."
      ]
    },
    {
      id: 6,
      name: "Lemon Herb Grilled Chicken",
      image: "/__l5e/assets-v1/bfdf6369-deef-4acd-986e-51f07820160a/recipe-herb-chicken.jpg",
      categories: ["Lunch", "Dinner", "Non-Vegetarian", "Healthy Meals"],
      prepTime: 15,
      cookTime: 20,
      servings: 2,
      difficulty: "Medium",
      estimatedCost: 145,
      popular: true,
      description: "Juicy seared chicken breast marinated in zesty lemon, garlic, and herbs with colorful roasted veggies.",
      ingredients: [
        { name: "Chicken Breast", amount: "300 g" },
        { name: "Lemon", amount: "1 pc" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Olive Oil", amount: "2 tbsp" },
        { name: "Bell Pepper", amount: "1 medium" },
        { name: "Carrot", amount: "1 medium" },
        { name: "Black Pepper", amount: "1/2 tsp" },
        { name: "Oregano", amount: "1 tsp" }
      ],
      instructions: [
        "Whisk lemon juice, minced garlic, olive oil, oregano, black pepper, and salt into a marinade.",
        "Coat chicken breast evenly and marinate for at least 15 minutes.",
        "Slice bell pepper and carrot into bite-sized strips.",
        "Sear chicken in a hot grill pan 6–7 minutes per side until cooked through; rest 5 minutes.",
        "Sauté vegetables in the same pan until charred at the edges and serve alongside sliced chicken."
      ]
    },
    {
      id: 7,
      name: "Kanda Batata Poha",
      image: "/fridgechef/assets/images/recipe-poha.svg",
      categories: ["Breakfast", "Snacks", "Vegetarian", "Healthy Meals", "Quick Recipes"],
      prepTime: 8,
      cookTime: 10,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 30,
      popular: false,
      description: "Light, fluffy flattened rice tempered with mustard seeds, golden potatoes, onions, peanuts, and fresh lemon.",
      ingredients: [
        { name: "Poha (Flattened Rice)", amount: "1.5 cups" },
        { name: "Onion", amount: "1 medium" },
        { name: "Potato", amount: "1 small" },
        { name: "Green Peas", amount: "1/3 cup" },
        { name: "Peanuts", amount: "2 tbsp" },
        { name: "Turmeric Powder", amount: "1/2 tsp" },
        { name: "Mustard Seeds", amount: "1/2 tsp" },
        { name: "Lemon", amount: "1/2 pc" },
        { name: "Cooking Oil", amount: "1.5 tbsp" }
      ],
      instructions: [
        "Rinse poha in a strainer for 10 seconds and let it drain and soften for 5 minutes.",
        "Heat oil in a kadai, roast peanuts until crunchy, and set aside.",
        "Crackle mustard seeds in the oil, then add finely diced potato and onion; sauté until tender.",
        "Add green peas, turmeric, and salt; cook 2 minutes.",
        "Fold in softened poha gently, steam covered for 2 minutes, top with peanuts and fresh lemon juice."
      ]
    },
    {
      id: 8,
      name: "Yellow Dal Tadka & Rice",
      image: "/fridgechef/assets/images/recipe-dal-tadka.svg",
      categories: ["Lunch", "Dinner", "Vegetarian", "Healthy Meals"],
      prepTime: 10,
      cookTime: 25,
      servings: 3,
      difficulty: "Easy",
      estimatedCost: 48,
      popular: false,
      description: "Comforting spiced yellow lentils finished with aromatic garlic-cumin ghee tempering over steamed rice.",
      ingredients: [
        { name: "Toor Dal", amount: "1 cup" },
        { name: "Basmati Rice", amount: "1 cup" },
        { name: "Tomato", amount: "1 medium" },
        { name: "Onion", amount: "1 medium" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Cumin Seeds", amount: "1 tsp" },
        { name: "Turmeric Powder", amount: "1/2 tsp" },
        { name: "Ghee", amount: "1.5 tbsp" },
        { name: "Coriander Leaves", amount: "2 tbsp" }
      ],
      instructions: [
        "Pressure-cook rinsed toor dal with turmeric, salt, and 3 cups water until soft and creamy.",
        "Simmer basmati rice separately until fluffy.",
        "In a small pan, heat ghee and sizzle cumin seeds and sliced garlic until fragrant.",
        "Add chopped onion and tomato; sauté until soft and spiced.",
        "Pour the sizzling tadka over hot dal, garnish with coriander leaves, and serve with rice."
      ]
    },
    {
      id: 9,
      name: "Creamy Garlic Spinach Pasta",
      image: "/fridgechef/assets/images/recipe-garlic-pasta.svg",
      categories: ["Dinner", "Vegetarian", "Quick Recipes"],
      prepTime: 8,
      cookTime: 15,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 75,
      popular: false,
      description: "Al dente pasta coated in a velvety garlic-milk cheese sauce studded with fresh spinach and sweet tomatoes.",
      ingredients: [
        { name: "Pasta", amount: "200 g" },
        { name: "Spinach", amount: "100 g" },
        { name: "Tomato", amount: "1 medium" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Milk", amount: "1 cup" },
        { name: "Cheese", amount: "60 g" },
        { name: "Butter", amount: "1.5 tbsp" },
        { name: "Black Pepper", amount: "1/2 tsp" },
        { name: "Oregano", amount: "1/2 tsp" }
      ],
      instructions: [
        "Boil pasta in salted water until al dente, reserving 1/4 cup pasta water.",
        "Melt butter in a skillet and sauté minced garlic for 1 minute until fragrant.",
        "Add diced tomato and chopped spinach; wilt spinach for 2 minutes.",
        "Pour in milk, bring to a gentle simmer, and stir in grated cheese, oregano, and black pepper.",
        "Toss drained pasta into the sauce with a splash of pasta water until glossy."
      ]
    },
    {
      id: 10,
      name: "Homestyle Butter Chicken",
      image: "/fridgechef/assets/images/recipe-butter-chicken.svg",
      categories: ["Lunch", "Dinner", "Non-Vegetarian"],
      prepTime: 20,
      cookTime: 25,
      servings: 3,
      difficulty: "Medium",
      estimatedCost: 175,
      popular: false,
      description: "Tender yogurt-marinated chicken simmered in a rich, velvety tomato-butter gravy with garam masala.",
      ingredients: [
        { name: "Chicken Breast", amount: "350 g" },
        { name: "Tomato", amount: "3 medium" },
        { name: "Onion", amount: "1 medium" },
        { name: "Yogurt", amount: "1/3 cup" },
        { name: "Butter", amount: "2 tbsp" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Ginger", amount: "1 inch" },
        { name: "Garam Masala", amount: "1 tsp" },
        { name: "Cream", amount: "2 tbsp" }
      ],
      instructions: [
        "Marinate chicken cubes in yogurt, half the ginger-garlic paste, garam masala, and salt for 15 minutes.",
        "Pan-sear marinated chicken in 1 tbsp butter until lightly charred and set aside.",
        "In the same pan, sauté onions, remaining garlic-ginger, and chopped tomatoes until soft, then blend smooth.",
        "Return tomato puree to the pan with remaining butter and simmer 6 minutes.",
        "Fold in seared chicken and cream; simmer 4 minutes until luscious."
      ]
    },
    {
      id: 11,
      name: "Classic Egg Bhurji & Roti",
      image: "/fridgechef/assets/images/recipe-egg-bhurji.svg",
      categories: ["Breakfast", "Dinner", "Non-Vegetarian", "Quick Recipes"],
      prepTime: 5,
      cookTime: 10,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 42,
      popular: false,
      description: "Indian-spiced soft scrambled eggs tossed with caramelized onions, tomatoes, and green chilies.",
      ingredients: [
        { name: "Eggs", amount: "4 pcs" },
        { name: "Onion", amount: "1 medium" },
        { name: "Tomato", amount: "1 medium" },
        { name: "Green Chili", amount: "1 pc" },
        { name: "Turmeric Powder", amount: "1/4 tsp" },
        { name: "Cumin Seeds", amount: "1/2 tsp" },
        { name: "Wheat Flour", amount: "1 cup" },
        { name: "Cooking Oil", amount: "1.5 tbsp" }
      ],
      instructions: [
        "Prepare soft rotis from wheat flour dough or warm ready rotis on a tawa.",
        "Heat oil in a skillet, add cumin seeds, chopped onion, and green chili; sauté until translucent.",
        "Stir in chopped tomato, turmeric, and salt; cook 2 minutes.",
        "Crack eggs directly into the pan and scramble gently on medium-low heat until soft curds form.",
        "Serve piping hot wrapped in or alongside warm rotis."
      ]
    },
    {
      id: 12,
      name: "Crispy Besan Chilla",
      image: "/fridgechef/assets/images/recipe-besan-chilla.svg",
      categories: ["Breakfast", "Snacks", "Vegetarian", "Healthy Meals", "Quick Recipes"],
      prepTime: 5,
      cookTime: 10,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 28,
      popular: false,
      description: "Protein-rich savory chickpea-flour crepes loaded with chopped spinach, onions, and juicy tomatoes.",
      ingredients: [
        { name: "Besan (Gram Flour)", amount: "1 cup" },
        { name: "Onion", amount: "1 small" },
        { name: "Tomato", amount: "1 small" },
        { name: "Spinach", amount: "50 g" },
        { name: "Turmeric Powder", amount: "1/4 tsp" },
        { name: "Cumin Seeds", amount: "1/2 tsp" },
        { name: "Cooking Oil", amount: "1 tbsp" }
      ],
      instructions: [
        "Whisk besan with water, turmeric, cumin seeds, and salt into a smooth pouring batter.",
        "Fold in finely chopped onion, tomato, and shredded spinach.",
        "Lightly oil a hot tawa, ladle batter, and spread gently into a thin circle.",
        "Cook 2 minutes per side until golden and crisp at the edges."
      ]
    },
    {
      id: 13,
      name: "Aloo Paratha with Curd",
      image: "/fridgechef/assets/images/recipe-aloo-paratha.svg",
      categories: ["Breakfast", "Lunch", "Vegetarian"],
      prepTime: 15,
      cookTime: 15,
      servings: 2,
      difficulty: "Medium",
      estimatedCost: 45,
      popular: false,
      description: "Flaky whole-wheat flatbreads stuffed with spiced mashed potatoes, topped with butter and cooling yogurt.",
      ingredients: [
        { name: "Wheat Flour", amount: "1.5 cups" },
        { name: "Potato", amount: "2 boiled" },
        { name: "Onion", amount: "1 small" },
        { name: "Green Chili", amount: "1 pc" },
        { name: "Coriander Leaves", amount: "2 tbsp" },
        { name: "Cumin Seeds", amount: "1/2 tsp" },
        { name: "Butter", amount: "1.5 tbsp" },
        { name: "Yogurt", amount: "1/2 cup" }
      ],
      instructions: [
        "Knead wheat flour with water and a pinch of salt into a soft, pliable dough.",
        "Mash boiled potatoes and mix with finely chopped onion, green chili, coriander, cumin, and salt.",
        "Stuff dough balls with the spiced potato filling and roll gently into parathas.",
        "Cook on a hot griddle with butter until golden spots appear on both sides.",
        "Serve hot with chilled yogurt."
      ]
    },
    {
      id: 14,
      name: "Garlic Chicken Stir-Fry",
      image: "/fridgechef/assets/images/recipe-chicken-stirfry.svg",
      categories: ["Dinner", "Lunch", "Non-Vegetarian", "Healthy Meals", "Quick Recipes"],
      prepTime: 10,
      cookTime: 12,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 130,
      popular: false,
      description: "High-protein chicken strips seared with crisp bell peppers, carrots, and broccoli in a savory garlic glaze.",
      ingredients: [
        { name: "Chicken Breast", amount: "250 g" },
        { name: "Bell Pepper", amount: "1 medium" },
        { name: "Carrot", amount: "1 medium" },
        { name: "Broccoli", amount: "1 cup florets" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Soy Sauce", amount: "2 tbsp" },
        { name: "Cooking Oil", amount: "1.5 tbsp" },
        { name: "Black Pepper", amount: "1/2 tsp" }
      ],
      instructions: [
        "Slice chicken breast into thin strips and toss with black pepper and 1 tbsp soy sauce.",
        "Heat oil in a wok on high heat and sear chicken 4–5 minutes until browned; remove briefly.",
        "Stir-fry garlic, broccoli, carrot, and bell pepper for 3 minutes until vibrant and tender-crisp.",
        "Return chicken with remaining soy sauce, toss 2 minutes, and serve hot."
      ]
    },
    {
      id: 15,
      name: "Banana Oat Protein Smoothie",
      image: "/fridgechef/assets/images/recipe-banana-smoothie.svg",
      categories: ["Breakfast", "Snacks", "Vegetarian", "Healthy Meals", "Quick Recipes"],
      prepTime: 4,
      cookTime: 0,
      servings: 1,
      difficulty: "Easy",
      estimatedCost: 32,
      popular: false,
      description: "Velvety no-cook breakfast shake blending sweet banana, rolled oats, yogurt, milk, and warm cinnamon.",
      ingredients: [
        { name: "Banana", amount: "1 ripe" },
        { name: "Milk", amount: "1 cup" },
        { name: "Oats", amount: "1/3 cup" },
        { name: "Yogurt", amount: "2 tbsp" },
        { name: "Honey", amount: "1 tsp" },
        { name: "Cinnamon", amount: "1/4 tsp" }
      ],
      instructions: [
        "Add sliced banana, oats, chilled milk, yogurt, honey, and cinnamon into a blender.",
        "Blend on high for 40 seconds until completely smooth and frothy.",
        "Pour into a chilled glass and dust with extra cinnamon."
      ]
    },
    {
      id: 16,
      name: "Masala Khichdi Comfort Bowl",
      image: "/fridgechef/assets/images/recipe-khichdi.svg",
      categories: ["Lunch", "Dinner", "Vegetarian", "Healthy Meals"],
      prepTime: 10,
      cookTime: 20,
      servings: 3,
      difficulty: "Easy",
      estimatedCost: 40,
      popular: false,
      description: "One-pot wholesome rice and moong dal simmered with peas, potatoes, cumin, turmeric, and pure ghee.",
      ingredients: [
        { name: "Basmati Rice", amount: "3/4 cup" },
        { name: "Moong Dal", amount: "1/2 cup" },
        { name: "Potato", amount: "1 small" },
        { name: "Green Peas", amount: "1/3 cup" },
        { name: "Tomato", amount: "1 medium" },
        { name: "Cumin Seeds", amount: "1 tsp" },
        { name: "Turmeric Powder", amount: "1/2 tsp" },
        { name: "Ghee", amount: "1.5 tbsp" }
      ],
      instructions: [
        "Rinse rice and moong dal together and soak for 10 minutes.",
        "Heat ghee in a pressure cooker or deep pot, crackle cumin seeds, and sauté chopped tomato and potato.",
        "Add green peas, turmeric, drained rice-dal, salt, and 3.5 cups water.",
        "Cook until soft and porridge-like (3 whistles or 18 minutes covered).",
        "Finish with a teaspoon of ghee on top."
      ]
    },
    {
      id: 17,
      name: "Paneer Bhurji Toasties",
      image: "/fridgechef/assets/images/recipe-paneer-toast.svg",
      categories: ["Breakfast", "Snacks", "Vegetarian", "Quick Recipes"],
      prepTime: 7,
      cookTime: 10,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 68,
      popular: false,
      description: "Crisp golden sandwiches packed with spiced crumbled paneer, crunchy bell peppers, and fresh coriander.",
      ingredients: [
        { name: "Paneer", amount: "150 g" },
        { name: "Bread", amount: "4 slices" },
        { name: "Onion", amount: "1 small" },
        { name: "Tomato", amount: "1 small" },
        { name: "Bell Pepper", amount: "1/2 pc" },
        { name: "Turmeric Powder", amount: "1/4 tsp" },
        { name: "Butter", amount: "1.5 tbsp" },
        { name: "Coriander Leaves", amount: "2 tbsp" }
      ],
      instructions: [
        "Crumble paneer finely with your fingers.",
        "Sauté chopped onion, bell pepper, and tomato in 1/2 tbsp butter until softened.",
        "Add crumbled paneer, turmeric, salt, and coriander leaves; toss 3 minutes.",
        "Spoon filling between bread slices and toast with remaining butter until crisp and golden."
      ]
    },
    {
      id: 18,
      name: "Chana Masala Bowl",
      image: "/fridgechef/assets/images/recipe-chana-masala.svg",
      categories: ["Lunch", "Dinner", "Vegetarian", "Healthy Meals"],
      prepTime: 10,
      cookTime: 20,
      servings: 3,
      difficulty: "Easy",
      estimatedCost: 58,
      popular: false,
      description: "Hearty chickpeas braised in a tangy onion-tomato gravy with roasted cumin, garam masala, and lemon.",
      ingredients: [
        { name: "Chickpeas", amount: "2 cups cooked" },
        { name: "Onion", amount: "1 large" },
        { name: "Tomato", amount: "2 medium" },
        { name: "Garlic", amount: "4 cloves" },
        { name: "Ginger", amount: "1 inch" },
        { name: "Cumin Seeds", amount: "1 tsp" },
        { name: "Garam Masala", amount: "1 tsp" },
        { name: "Cooking Oil", amount: "1.5 tbsp" },
        { name: "Lemon", amount: "1/2 pc" }
      ],
      instructions: [
        "Heat oil in a pan, crackle cumin seeds, and sauté finely chopped onion, garlic, and ginger until golden.",
        "Add chopped tomatoes and cook down into a thick, glossy masala.",
        "Stir in garam masala and salt, then add chickpeas with 1/2 cup water.",
        "Simmer 10 minutes, lightly mashing a few chickpeas to thicken the gravy; finish with lemon juice."
      ]
    },
    {
      id: 19,
      name: "Garden Cucumber Raita & Veg Pulao",
      image: "/fridgechef/assets/images/recipe-veg-pulao.svg",
      categories: ["Lunch", "Dinner", "Vegetarian"],
      prepTime: 12,
      cookTime: 20,
      servings: 3,
      difficulty: "Easy",
      estimatedCost: 65,
      popular: false,
      description: "Fragrant basmati rice cooked with carrots, green peas, and garam masala, paired with cool cucumber raita.",
      ingredients: [
        { name: "Basmati Rice", amount: "1.5 cups" },
        { name: "Carrot", amount: "1 medium" },
        { name: "Green Peas", amount: "1/2 cup" },
        { name: "Onion", amount: "1 medium" },
        { name: "Cucumber", amount: "1/2 pc" },
        { name: "Yogurt", amount: "3/4 cup" },
        { name: "Cumin Seeds", amount: "1 tsp" },
        { name: "Ghee", amount: "1 tbsp" },
        { name: "Garam Masala", amount: "1/2 tsp" }
      ],
      instructions: [
        "Sauté sliced onion and cumin seeds in ghee, then add diced carrot, green peas, and garam masala.",
        "Stir in soaked basmati rice and 2.5 cups hot water; simmer covered 15 minutes until fluffy.",
        "Meanwhile, grate cucumber and whisk into chilled yogurt with a pinch of salt and roasted cumin.",
        "Serve warm aromatic pulao alongside the cooling cucumber raita."
      ]
    },
    {
      id: 20,
      name: "Roasted Tomato & Garlic Soup",
      image: "/fridgechef/assets/images/recipe-tomato-soup.svg",
      categories: ["Snacks", "Dinner", "Vegetarian", "Healthy Meals"],
      prepTime: 10,
      cookTime: 20,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 44,
      popular: false,
      description: "Velvety, naturally sweet tomato soup infused with mellow roasted garlic, butter, and crisp croutons.",
      ingredients: [
        { name: "Tomato", amount: "4 large" },
        { name: "Onion", amount: "1 small" },
        { name: "Garlic", amount: "5 cloves" },
        { name: "Butter", amount: "1.5 tbsp" },
        { name: "Black Pepper", amount: "1/2 tsp" },
        { name: "Bread", amount: "2 slices" },
        { name: "Milk", amount: "1/4 cup" }
      ],
      instructions: [
        "Simmer quartered tomatoes, onion, and garlic in butter for 10 minutes until soft and fragrant.",
        "Add 1.5 cups water, simmer 8 minutes, then blend until completely smooth.",
        "Return to pot, stir in milk, black pepper, and salt.",
        "Cube bread and toast in a dry pan for crunchy croutons; serve topped over warm soup."
      ]
    },
    {
      id: 21,
      name: "Egg Fried Noodles",
      image: "/fridgechef/assets/images/recipe-egg-noodles.svg",
      categories: ["Dinner", "Snacks", "Non-Vegetarian", "Quick Recipes"],
      prepTime: 8,
      cookTime: 12,
      servings: 2,
      difficulty: "Easy",
      estimatedCost: 62,
      popular: false,
      description: "Springy wok-tossed noodles with fluffy scrambled eggs, julienned carrots, bell peppers, and soy sauce.",
      ingredients: [
        { name: "Noodles", amount: "200 g" },
        { name: "Eggs", amount: "2 pcs" },
        { name: "Carrot", amount: "1 small" },
        { name: "Bell Pepper", amount: "1 small" },
        { name: "Onion", amount: "1 small" },
        { name: "Garlic", amount: "3 cloves" },
        { name: "Soy Sauce", amount: "1.5 tbsp" },
        { name: "Cooking Oil", amount: "2 tbsp" },
        { name: "Black Pepper", amount: "1/2 tsp" }
      ],
      instructions: [
        "Boil noodles until tender, drain, and rinse briefly under cool water.",
        "Scramble eggs in 1 tbsp hot oil and set aside.",
        "Stir-fry garlic, sliced onion, carrot, and bell pepper over high heat for 2–3 minutes.",
        "Add noodles, soy sauce, black pepper, and scrambled eggs; toss well for 2 minutes."
      ]
    },
    {
      id: 22,
      name: "Crispy Potato & Pea Cutlets",
      image: "/fridgechef/assets/images/recipe-veg-cutlets.svg",
      categories: ["Snacks", "Vegetarian"],
      prepTime: 15,
      cookTime: 15,
      servings: 3,
      difficulty: "Medium",
      estimatedCost: 38,
      popular: false,
      description: "Golden pan-seared patties of spiced mashed potato, sweet green peas, and toasted breadcrumb crunch.",
      ingredients: [
        { name: "Potato", amount: "3 boiled" },
        { name: "Green Peas", amount: "1/2 cup" },
        { name: "Onion", amount: "1 small" },
        { name: "Bread", amount: "2 slices" },
        { name: "Coriander Leaves", amount: "2 tbsp" },
        { name: "Garam Masala", amount: "1/2 tsp" },
        { name: "Cooking Oil", amount: "2 tbsp" }
      ],
      instructions: [
        "Blitz bread slices into fresh breadcrumbs.",
        "Mash boiled potatoes with steamed green peas, finely chopped onion, coriander, garam masala, salt, and half the crumbs.",
        "Shape into 6 neat round patties and press remaining crumbs onto the outside.",
        "Pan-fry in shallow oil 3 minutes per side until crisp and golden brown."
      ]
    },
    {
      id: 23,
      name: "Apple Cinnamon Overnight Oats",
      image: "/fridgechef/assets/images/recipe-overnight-oats.svg",
      categories: ["Breakfast", "Vegetarian", "Healthy Meals", "Quick Recipes"],
      prepTime: 5,
      cookTime: 0,
      servings: 1,
      difficulty: "Easy",
      estimatedCost: 46,
      popular: false,
      description: "Creamy chilled oats soaked with milk, yogurt, crisp diced apple, honey, and warming cinnamon.",
      ingredients: [
        { name: "Oats", amount: "1/2 cup" },
        { name: "Milk", amount: "3/4 cup" },
        { name: "Apple", amount: "1 medium" },
        { name: "Yogurt", amount: "2 tbsp" },
        { name: "Honey", amount: "1.5 tsp" },
        { name: "Cinnamon", amount: "1/2 tsp" }
      ],
      instructions: [
        "Combine rolled oats, milk, yogurt, honey, and cinnamon in a jar or bowl.",
        "Fold in half of the finely diced apple and chill at least 2 hours or overnight.",
        "Top with the remaining crisp apple cubes just before eating."
      ]
    },
    {
      id: 24,
      name: "Peppery Chicken & Rice Skillet",
      image: "/fridgechef/assets/images/recipe-chicken-rice.svg",
      categories: ["Lunch", "Dinner", "Non-Vegetarian"],
      prepTime: 10,
      cookTime: 22,
      servings: 2,
      difficulty: "Medium",
      estimatedCost: 125,
      popular: false,
      description: "One-pan golden chicken bites simmered with aromatic basmati rice, bell peppers, and cracked black pepper.",
      ingredients: [
        { name: "Chicken Breast", amount: "250 g" },
        { name: "Basmati Rice", amount: "1 cup" },
        { name: "Onion", amount: "1 medium" },
        { name: "Bell Pepper", amount: "1 small" },
        { name: "Garlic", amount: "3 cloves" },
        { name: "Butter", amount: "1.5 tbsp" },
        { name: "Black Pepper", amount: "1 tsp" },
        { name: "Turmeric Powder", amount: "1/4 tsp" }
      ],
      instructions: [
        "Cut chicken into bite-sized pieces and season with salt and black pepper.",
        "Brown chicken in butter inside a deep skillet, then add garlic, onion, and bell pepper.",
        "Stir in rinsed basmati rice, turmeric, and 2 cups warm water.",
        "Cover and simmer gently for 15 minutes until rice absorbs the flavorful broth."
      ]
    }
  ];

  /* ==================== APPLICATION STATE ==================== */
  const state = {
    currentView: "home",
    ingredients: [],
    favourites: [],
    profile: {
      name: "Home Chef",
      diet: "All",
      servings: 2,
      budget: 100
    },
    fridgeFilter: {
      search: "",
      category: "All",
      sort: "expiry-asc"
    },
    recipeFilter: {
      search: "",
      category: "All",
      time: "all",
      sort: "match",
      fridgeMatchHighlight: true
    },
    expiryFilter: "all",
    budgetFilter: "all",
    lastSurpriseId: null
  };

  /* ==================== DATE & MATCHING HELPERS ==================== */
  function formatDateYMD(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function offsetDateYMD(days) {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
    return formatDateYMD(d);
  }

  function parseLocalYMD(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function getExpiryInfo(dateStr) {
    const target = parseLocalYMD(dateStr);
    if (!target) {
      return { status: "fresh", daysLeft: 99, label: "No date", badgeClass: "status-fresh", meterPct: 80, meterColor: "#278451" };
    }
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffMs = target.getTime() - today.getTime();
    const daysLeft = Math.round(diffMs / 86400000);

    if (daysLeft < 0) {
      const ago = Math.abs(daysLeft);
      return {
        status: "expired",
        daysLeft,
        label: ago === 1 ? "Expired yesterday" : `Expired ${ago}d ago`,
        badgeClass: "status-expired",
        meterPct: 100,
        meterColor: "#b91c1c"
      };
    }
    if (daysLeft === 0) {
      return {
        status: "today",
        daysLeft,
        label: "Expiring Today",
        badgeClass: "status-today",
        meterPct: 90,
        meterColor: "#c2410c"
      };
    }
    if (daysLeft <= 3) {
      return {
        status: "soon",
        daysLeft,
        label: daysLeft === 1 ? "1 day left" : `${daysLeft} days left`,
        badgeClass: "status-soon",
        meterPct: 68,
        meterColor: "#b45309"
      };
    }
    const meterPct = Math.max(15, Math.min(100, Math.round((Math.min(daysLeft, 14) / 14) * 100)));
    return {
      status: "fresh",
      daysLeft,
      label: `Fresh · ${daysLeft}d left`,
      badgeClass: "status-fresh",
      meterPct,
      meterColor: "#278451"
    };
  }

  function formatDisplayDate(dateStr) {
    const d = parseLocalYMD(dateStr);
    if (!d) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function normalizeIngredientName(raw) {
    let s = String(raw || "")
      .toLowerCase()
      .replace(/\(.*?\)/g, "")
      .replace(/[^a-z\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (INGREDIENT_ALIASES[s]) {
      s = INGREDIENT_ALIASES[s];
    }

    if (s.endsWith("ies") && s.length > 4) {
      s = s.slice(0, -3) + "y";
    } else if (s.endsWith("oes") && s.length > 4) {
      s = s.slice(0, -2);
    } else if (s.endsWith("s") && !s.endsWith("ss") && s.length > 3) {
      s = s.slice(0, -1);
    }

    if (INGREDIENT_ALIASES[s]) {
      s = INGREDIENT_ALIASES[s];
    }
    return s;
  }

  function ingredientMatches(fridgeNorm, recipeNorm) {
    if (!fridgeNorm || !recipeNorm) return false;
    if (fridgeNorm === recipeNorm) return true;
    const fWords = fridgeNorm.split(" ");
    const rWords = recipeNorm.split(" ");
    if (fWords.length === 1 && rWords.includes(fWords[0]) && fWords[0].length >= 4) return true;
    if (rWords.length === 1 && fWords.includes(rWords[0]) && rWords[0].length >= 4) return true;
    return false;
  }

  function analyzeRecipeMatch(recipe) {
    const usableFridge = state.ingredients.filter((item) => getExpiryInfo(item.expiryDate).status !== "expired");
    const fridgeNorms = usableFridge.map((item) => ({
      raw: item,
      norm: normalizeIngredientName(item.name),
      expiryStatus: getExpiryInfo(item.expiryDate).status
    }));

    const available = [];
    const missing = [];
    const rescuesExpiring = [];

    recipe.ingredients.forEach((req) => {
      const reqNorm = normalizeIngredientName(req.name);
      const found = fridgeNorms.find((f) => ingredientMatches(f.norm, reqNorm));
      if (found) {
        available.push(req);
        if (found.expiryStatus === "today" || found.expiryStatus === "soon") {
          rescuesExpiring.push(found.raw.name);
        }
      } else {
        missing.push(req);
      }
    });

    const total = recipe.ingredients.length;
    const matchPercent = total ? Math.round((available.length / total) * 100) : 0;

    return {
      available,
      missing,
      availableCount: available.length,
      missingCount: missing.length,
      totalCount: total,
      matchPercent,
      rescuesExpiring: [...new Set(rescuesExpiring)]
    };
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ==================== SAMPLE SEED DATA ==================== */
  function createSampleIngredients() {
    const now = Date.now();
    return [
      { id: "ing-1", name: "Spinach", category: "Vegetables", quantity: 250, unit: "g", expiryDate: offsetDateYMD(0), createdAt: now - 1000 * 60 * 60 * 2 },
      { id: "ing-2", name: "Tomato", category: "Vegetables", quantity: 6, unit: "pcs", expiryDate: offsetDateYMD(2), createdAt: now - 1000 * 60 * 60 * 5 },
      { id: "ing-3", name: "Onion", category: "Vegetables", quantity: 4, unit: "pcs", expiryDate: offsetDateYMD(10), createdAt: now - 1000 * 60 * 60 * 12 },
      { id: "ing-4", name: "Paneer", category: "Dairy Products", quantity: 200, unit: "g", expiryDate: offsetDateYMD(1), createdAt: now - 1000 * 60 * 40 },
      { id: "ing-5", name: "Milk", category: "Dairy Products", quantity: 1, unit: "L", expiryDate: offsetDateYMD(2), createdAt: now - 1000 * 60 * 90 },
      { id: "ing-6", name: "Eggs", category: "Eggs", quantity: 6, unit: "pcs", expiryDate: offsetDateYMD(8), createdAt: now - 1000 * 60 * 25 },
      { id: "ing-7", name: "Bread", category: "Grains", quantity: 1, unit: "pack", expiryDate: offsetDateYMD(3), createdAt: now - 1000 * 60 * 180 },
      { id: "ing-8", name: "Basmati Rice", category: "Grains", quantity: 1.5, unit: "kg", expiryDate: offsetDateYMD(45), createdAt: now - 1000 * 60 * 60 * 24 },
      { id: "ing-9", name: "Banana", category: "Fruits", quantity: 4, unit: "pcs", expiryDate: offsetDateYMD(1), createdAt: now - 1000 * 60 * 15 },
      { id: "ing-10", name: "Chicken Breast", category: "Meat", quantity: 400, unit: "g", expiryDate: offsetDateYMD(2), createdAt: now - 1000 * 60 * 50 },
      { id: "ing-11", name: "Garlic", category: "Vegetables", quantity: 1, unit: "bunch", expiryDate: offsetDateYMD(14), createdAt: now - 1000 * 60 * 300 },
      { id: "ing-12", name: "Turmeric Powder", category: "Spices", quantity: 100, unit: "g", expiryDate: offsetDateYMD(90), createdAt: now - 1000 * 60 * 500 },
      { id: "ing-13", name: "Cumin Seeds", category: "Spices", quantity: 80, unit: "g", expiryDate: offsetDateYMD(75), createdAt: now - 1000 * 60 * 600 },
      { id: "ing-14", name: "Cooking Oil", category: "Others", quantity: 500, unit: "ml", expiryDate: offsetDateYMD(60), createdAt: now - 1000 * 60 * 700 },
      { id: "ing-15", name: "Butter", category: "Dairy Products", quantity: 100, unit: "g", expiryDate: offsetDateYMD(12), createdAt: now - 1000 * 60 * 10 },
      { id: "ing-16", name: "Coriander Leaves", category: "Vegetables", quantity: 1, unit: "bunch", expiryDate: offsetDateYMD(-1), createdAt: now - 1000 * 60 * 60 * 48 }
    ];
  }

  /* ==================== STORAGE MANAGEMENT ==================== */
  function loadState() {
    try {
      const initialized = localStorage.getItem(STORAGE_KEYS.INIT);
      if (!initialized) {
        state.ingredients = createSampleIngredients();
        state.favourites = [1, 2];
        localStorage.setItem(STORAGE_KEYS.INGREDIENTS, JSON.stringify(state.ingredients));
        localStorage.setItem(STORAGE_KEYS.FAVOURITES, JSON.stringify(state.favourites));
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
        localStorage.setItem(STORAGE_KEYS.INIT, "true");
      } else {
        const storedIng = JSON.parse(localStorage.getItem(STORAGE_KEYS.INGREDIENTS) || "[]");
        const storedFavs = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVOURITES) || "[]");
        const storedProfile = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE) || "null");

        if (Array.isArray(storedIng)) state.ingredients = storedIng;
        if (Array.isArray(storedFavs)) state.favourites = storedFavs;
        if (storedProfile && typeof storedProfile === "object") {
          state.profile = { ...state.profile, ...storedProfile };
        }
      }
    } catch (err) {
      state.ingredients = createSampleIngredients();
      state.favourites = [1, 2];
    }
  }

  function saveIngredients() {
    localStorage.setItem(STORAGE_KEYS.INGREDIENTS, JSON.stringify(state.ingredients));
  }

  function saveFavourites() {
    localStorage.setItem(STORAGE_KEYS.FAVOURITES, JSON.stringify(state.favourites));
  }

  function saveProfile() {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
  }

  /* ==================== TOAST NOTIFICATIONS ==================== */
  function showToast(message, type = "default") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === "success" ? `${ICONS.check}` : type === "warn" ? `${ICONS.warn}` : `${ICONS.sparkles}`;
    toast.innerHTML = `<span aria-hidden="true">${icon}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  /* ==================== NAVIGATION & ROUTING ==================== */
  const VALID_VIEWS = ["home", "fridge", "recipes", "expiry", "favourites", "budget", "about", "profile"];

  function navigateTo(viewName, options = {}) {
    const target = VALID_VIEWS.includes(viewName) ? viewName : "home";
    state.currentView = target;

    document.querySelectorAll(".view").forEach((sec) => {
      sec.hidden = sec.id !== `view-${target}`;
      sec.classList.toggle("active", sec.id === `view-${target}`);
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-link") || btn.classList.contains("mobile-nav-link")) {
        btn.classList.toggle("active", btn.dataset.nav === target);
      }
    });

    closeMobileMenu();

    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    if (!options.skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    renderActiveView();
  }

  function closeMobileMenu() {
    const mobileNav = document.getElementById("mobile-nav");
    const menuBtn = document.getElementById("mobile-menu-btn");
    if (mobileNav && menuBtn) {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }
  }

  /* ==================== BADGES & METRICS ==================== */
  function updateBadges() {
    const totalFridge = state.ingredients.length;
    const expiringCount = state.ingredients.filter((i) => {
      const st = getExpiryInfo(i.expiryDate).status;
      return st === "today" || st === "soon" || st === "expired";
    }).length;
    const favCount = state.favourites.length;

    const pairs = [
      ["nav-badge-fridge", totalFridge],
      ["mobile-badge-fridge", totalFridge],
      ["nav-badge-expiry", expiringCount],
      ["mobile-badge-expiry", expiringCount],
      ["nav-badge-favs", favCount],
      ["mobile-badge-favs", favCount]
    ];

    pairs.forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    });
  }

  /* ==================== SHARED RECIPE CARD RENDERER ==================== */
  function buildRecipeCardHTML(recipe, extraBadgeText = "") {
    const match = analyzeRecipeMatch(recipe);
    const isFav = state.favourites.includes(recipe.id);
    const totalTime = recipe.prepTime + recipe.cookTime;
    const highMatch = match.matchPercent >= 60;

    return `
      <article class="recipe-card" data-recipe-id="${recipe.id}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(recipe.name)}">
        <div class="recipe-card-media">
          <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.name)}" loading="lazy" />
          <span class="recipe-match-pill ${highMatch ? "high" : ""}">
            ${match.availableCount}/${match.totalCount} matched (${match.matchPercent}%)
          </span>
          <button type="button" class="recipe-fav-btn ${isFav ? "saved" : ""}" data-fav-toggle="${recipe.id}" aria-label="${isFav ? "Remove from favourites" : "Add to favourites"}" title="${isFav ? "Saved in favourites" : "Save to favourites"}">
            ${isFav ? `${ICONS.heartOn}` : `${ICONS.heart}`}
          </button>
          <span class="recipe-cost-pill">Est. ₹${recipe.estimatedCost}</span>
        </div>
        <div class="recipe-card-body">
          <div class="recipe-tags-row">
            ${extraBadgeText ? `<span class="tag-pill rescue-pill">${escapeHtml(extraBadgeText)}</span>` : ""}
            ${recipe.categories.slice(0, 3).map((cat) => `<span class="tag-pill">${escapeHtml(cat)}</span>`).join("")}
          </div>
          <h3 class="recipe-card-title">${escapeHtml(recipe.name)}</h3>
          <div class="recipe-meta-row">
            <span>${ICONS.timer} ${totalTime} min (${recipe.cookTime}m cook)</span>
            <span>${ICONS.gauge} ${escapeHtml(recipe.difficulty)}</span>
            <span>${ICONS.utensils} ${recipe.servings} serv</span>
          </div>
          <div class="recipe-ingredient-summary">
            <span class="avail-text">${ICONS.check} ${match.availableCount} Available</span>
            <span class="missing-text">${match.missingCount === 0 ? "All ingredients ready!" : `${match.missingCount} Missing`}</span>
          </div>
        </div>
      </article>
    `;
  }

  /* ==================== 1. RENDER HOME VIEW ==================== */
  function getRecipeOfTheDay() {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - startOfYear) / 86400000);
    return RECIPES[dayOfYear % RECIPES.length];
  }

  function renderHome() {
    const name = state.profile.name?.trim() || "Home Chef";
    const welcomeEl = document.getElementById("home-welcome-message");
    if (welcomeEl) {
      welcomeEl.textContent = `Welcome back, ${name}! Discover fresh meals tailored to your kitchen.`;
    }

    const expiringSoonItems = state.ingredients
      .filter((item) => {
        const s = getExpiryInfo(item.expiryDate).status;
        return s === "today" || s === "soon";
      })
      .sort((a, b) => getExpiryInfo(a.expiryDate).daysLeft - getExpiryInfo(b.expiryDate).daysLeft);

    const readyCount = RECIPES.filter((r) => analyzeRecipeMatch(r).matchPercent >= 60).length;

    const mFridge = document.getElementById("metric-fridge-count");
    const mExp = document.getElementById("metric-expiring-count");
    const mReady = document.getElementById("metric-ready-count");
    const heroMatch = document.getElementById("hero-match-preview");
    const heroWaste = document.getElementById("hero-waste-preview");

    if (mFridge) mFridge.textContent = String(state.ingredients.length);
    if (mExp) mExp.textContent = String(expiringSoonItems.length);
    if (mReady) mReady.textContent = String(readyCount);
    if (heroMatch) heroMatch.textContent = `${readyCount} High-Match Meals`;
    if (heroWaste) heroWaste.textContent = `${expiringSoonItems.length} Items Need Priority`;

    // Recipe of the Day
    const rotd = getRecipeOfTheDay();
    const rotdMatch = analyzeRecipeMatch(rotd);
    const rotdContainer = document.getElementById("home-rotd-container");
    if (rotdContainer) {
      rotdContainer.innerHTML = `
        <article class="rotd-card">
          <div class="rotd-image-wrap">
            <img src="${escapeHtml(rotd.image)}" alt="${escapeHtml(rotd.name)}" />
            <span class="rotd-badge">${ICONS.star} Recipe of the Day · ${rotdMatch.matchPercent}% Match</span>
          </div>
          <div class="rotd-body">
            <div class="recipe-tags-row">
              ${rotd.categories.map((c) => `<span class="tag-pill">${escapeHtml(c)}</span>`).join("")}
            </div>
            <h3 class="rotd-title">${escapeHtml(rotd.name)}</h3>
            <p class="rotd-desc">${escapeHtml(rotd.description)}</p>
            <div class="recipe-meta-row">
              <span>${ICONS.timer} Prep ${rotd.prepTime}m · Cook ${rotd.cookTime}m</span>
              <span>${ICONS.gauge} ${escapeHtml(rotd.difficulty)}</span>
              <span>${ICONS.cost} Est. ₹${rotd.estimatedCost}</span>
            </div>
            <div class="comparison-counts">
              <span class="count-pill-avail">${ICONS.check} ${rotdMatch.availableCount} Available in Fridge</span>
              <span class="count-pill-miss">${rotdMatch.missingCount} Missing</span>
            </div>
            <div class="hero-cta-group" style="margin-bottom:0; margin-top:0.35rem;">
              <button type="button" class="btn btn-primary" data-recipe-id="${rotd.id}">View Recipe Details</button>
              <button type="button" class="btn btn-outline" data-fav-toggle="${rotd.id}">
                ${state.favourites.includes(rotd.id) ? `<span>${ICONS.heartOn} Saved</span>` : `<span>${ICONS.heart} Save Recipe</span>`}
              </button>
            </div>
          </div>
        </article>
      `;
    }

    // Recently Added Ingredients
    const recentContainer = document.getElementById("home-recent-ingredients");
    if (recentContainer) {
      const recent = [...state.ingredients].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 4);
      if (!recent.length) {
        recentContainer.innerHTML = `<p class="muted-text">Your fridge is empty. Add your first ingredient to get started!</p>`;
      } else {
        recentContainer.innerHTML = recent.map((item) => {
          const emoji = getIngredientIcon(item, `${ICONS.catDefault}`);
          const exp = getExpiryInfo(item.expiryDate);
          return `
            <div class="mini-row">
              <div class="mini-row-left">
                <div class="mini-emoji" aria-hidden="true">${emoji}</div>
                <div>
                  <div class="mini-name">${escapeHtml(item.name)}</div>
                  <div class="mini-meta">${escapeHtml(item.quantity)} ${escapeHtml(item.unit)} · ${escapeHtml(item.category)}</div>
                </div>
              </div>
              <span class="status-badge ${exp.badgeClass}">${escapeHtml(exp.label)}</span>
            </div>
          `;
        }).join("");
      }
    }

    // Expiring Soon
    const expiringContainer = document.getElementById("home-expiring-soon");
    if (expiringContainer) {
      const topExpiring = expiringSoonItems.slice(0, 4);
      if (!topExpiring.length) {
        expiringContainer.innerHTML = `<p class="muted-text">Great news! Nothing is expiring in the next 3 days.</p>`;
      } else {
        expiringContainer.innerHTML = topExpiring.map((item) => {
          const exp = getExpiryInfo(item.expiryDate);
          const emoji = getIngredientIcon(item, `${ICONS.expiry}`);
          return `
            <div class="mini-row">
              <div class="mini-row-left">
                <div class="mini-emoji" aria-hidden="true">${emoji}</div>
                <div>
                  <div class="mini-name">${escapeHtml(item.name)}</div>
                  <div class="mini-meta">Expires ${escapeHtml(formatDisplayDate(item.expiryDate))}</div>
                </div>
              </div>
              <span class="status-badge ${exp.badgeClass}">${escapeHtml(exp.label)}</span>
            </div>
          `;
        }).join("");
      }
    }

    // Popular Recipes
    const popularContainer = document.getElementById("home-popular-recipes");
    if (popularContainer) {
      const popular = RECIPES.filter((r) => r.popular).slice(0, 6);
      popularContainer.innerHTML = popular.map((r) => buildRecipeCardHTML(r)).join("");
    }
  }

  /* ==================== 2. RENDER MY FRIDGE ==================== */
  function renderFridge() {
    let fresh = 0;
    let soon = 0;
    let expired = 0;

    state.ingredients.forEach((item) => {
      const st = getExpiryInfo(item.expiryDate).status;
      if (st === "expired") expired++;
      else if (st === "today" || st === "soon") soon++;
      else fresh++;
    });

    document.getElementById("fridge-kpi-total").textContent = String(state.ingredients.length);
    document.getElementById("fridge-kpi-fresh").textContent = String(fresh);
    document.getElementById("fridge-kpi-soon").textContent = String(soon);
    document.getElementById("fridge-kpi-expired").textContent = String(expired);

    const search = state.fridgeFilter.search.trim().toLowerCase();
    const cat = state.fridgeFilter.category;
    const sort = state.fridgeFilter.sort;

    let items = state.ingredients.filter((item) => {
      const matchCat = cat === "All" || item.category === cat;
      const matchSearch = !search || item.name.toLowerCase().includes(search) || item.category.toLowerCase().includes(search);
      return matchCat && matchSearch;
    });

    items.sort((a, b) => {
      if (sort === "newest") return (b.createdAt || 0) - (a.createdAt || 0);
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      return getExpiryInfo(a.expiryDate).daysLeft - getExpiryInfo(b.expiryDate).daysLeft;
    });

    const grid = document.getElementById("fridge-grid");
    const empty = document.getElementById("fridge-empty");

    if (!items.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = items.map((item) => {
      const exp = getExpiryInfo(item.expiryDate);
      const emoji = getIngredientIcon(item, `${ICONS.catDefault}`);
      return `
        <article class="ingredient-card">
          <div class="ing-card-top">
            <div class="ing-visual" aria-hidden="true">${emoji}</div>
            <div class="ing-title-wrap">
              <h3 class="ing-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</h3>
              <span class="ing-category-tag">${escapeHtml(item.category)}</span>
            </div>
          </div>

          <div class="ing-details-row">
            <span class="ing-qty-label">${escapeHtml(item.quantity)} ${escapeHtml(item.unit)}</span>
            <span class="ing-date-label">Exp: ${escapeHtml(formatDisplayDate(item.expiryDate))}</span>
          </div>

          <div class="ing-card-footer">
            <span class="status-badge ${exp.badgeClass}">${escapeHtml(exp.label)}</span>
            <div class="card-icon-actions">
              <button type="button" class="icon-btn" data-edit-ing="${escapeHtml(item.id)}" title="Edit ingredient" aria-label="Edit ${escapeHtml(item.name)}">${ICONS.edit}</button>
              <button type="button" class="icon-btn danger" data-delete-ing="${escapeHtml(item.id)}" title="Delete ingredient" aria-label="Delete ${escapeHtml(item.name)}">${ICONS.trash}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ==================== 3. RENDER FIND RECIPES ==================== */
  function renderRecipes() {
    const search = state.recipeFilter.search.trim().toLowerCase();
    const cat = state.recipeFilter.category;
    const maxTime = state.recipeFilter.time === "all" ? Infinity : Number(state.recipeFilter.time);
    const sortBy = state.recipeFilter.sort;

    let list = RECIPES.map((recipe) => ({
      recipe,
      match: analyzeRecipeMatch(recipe)
    })).filter(({ recipe }) => {
      const matchCat = cat === "All" || recipe.categories.includes(cat);
      const matchTime = recipe.cookTime <= maxTime;
      const matchSearch = !search ||
        recipe.name.toLowerCase().includes(search) ||
        recipe.description.toLowerCase().includes(search) ||
        recipe.ingredients.some((i) => i.name.toLowerCase().includes(search));
      return matchCat && matchTime && matchSearch;
    });

    list.sort((a, b) => {
      if (sortBy === "time") {
        return (a.recipe.prepTime + a.recipe.cookTime) - (b.recipe.prepTime + b.recipe.cookTime);
      }
      if (sortBy === "cost") {
        return a.recipe.estimatedCost - b.recipe.estimatedCost;
      }
      // Best Fridge Match: highest number of available ingredients, then match %, then fewest missing
      if (b.match.availableCount !== a.match.availableCount) {
        return b.match.availableCount - a.match.availableCount;
      }
      if (b.match.matchPercent !== a.match.matchPercent) {
        return b.match.matchPercent - a.match.matchPercent;
      }
      return a.match.missingCount - b.match.missingCount;
    });

    const statusEl = document.getElementById("recipes-match-status");
    if (statusEl) {
      const readyCount = list.filter((x) => x.match.availableCount >= 3).length;
      statusEl.textContent = sortBy === "match"
        ? `Showing ${list.length} recipes ranked by highest number of your fridge ingredients (${readyCount} strong matches).`
        : `Showing ${list.length} recipes matching your active filters.`;
    }

    const grid = document.getElementById("recipes-grid");
    const empty = document.getElementById("recipes-empty");

    if (!list.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list.map(({ recipe }) => buildRecipeCardHTML(recipe)).join("");
  }

  /* ==================== 4. RENDER EXPIRY TRACKER ==================== */
  function renderExpiry() {
    const counts = { today: 0, soon: 0, fresh: 0, expired: 0 };
    const enriched = state.ingredients.map((item) => {
      const exp = getExpiryInfo(item.expiryDate);
      counts[exp.status]++;
      return { item, exp };
    });

    document.getElementById("expiry-count-today").textContent = String(counts.today);
    document.getElementById("expiry-count-soon").textContent = String(counts.soon);
    document.getElementById("expiry-count-fresh").textContent = String(counts.fresh);
    document.getElementById("expiry-count-expired").textContent = String(counts.expired);

    const filtered = enriched
      .filter(({ exp }) => state.expiryFilter === "all" || exp.status === state.expiryFilter)
      .sort((a, b) => a.exp.daysLeft - b.exp.daysLeft);

    const grid = document.getElementById("expiry-grid");
    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">${ICONS.emptySprout}</div>
          <h3>No ingredients in this expiry category</h3>
          <p>Switch tabs or add more items in My Fridge to monitor their shelf life.</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(({ item, exp }) => {
        const emoji = getIngredientIcon(item, `${ICONS.catDefault}`);
        return `
          <article class="ingredient-card">
            <div class="ing-card-top">
              <div class="ing-visual" aria-hidden="true">${emoji}</div>
              <div class="ing-title-wrap">
                <h3 class="ing-name">${escapeHtml(item.name)}</h3>
                <span class="ing-category-tag">${escapeHtml(item.category)}</span>
              </div>
              <span class="status-badge ${exp.badgeClass}">${escapeHtml(exp.label)}</span>
            </div>

            <div class="ing-details-row">
              <span class="ing-qty-label">${escapeHtml(item.quantity)} ${escapeHtml(item.unit)}</span>
              <span class="ing-date-label">Expiry: ${escapeHtml(formatDisplayDate(item.expiryDate))}</span>
            </div>

            <div class="expiry-meter" aria-hidden="true">
              <div class="expiry-meter-fill" style="width:${exp.meterPct}%; background:${exp.meterColor};"></div>
            </div>

            <div class="ing-card-footer">
              <button type="button" class="btn btn-sm btn-outline" data-edit-ing="${escapeHtml(item.id)}">Update Date</button>
              <button type="button" class="btn btn-sm btn-cream" data-delete-ing="${escapeHtml(item.id)}">Mark Used</button>
            </div>
          </article>
        `;
      }).join("");
    }

    // Rescue Recipes using ingredients expiring today or soon
    const rescueContainer = document.getElementById("expiry-rescue-recipes");
    const rescueMatches = RECIPES.map((recipe) => ({
      recipe,
      match: analyzeRecipeMatch(recipe)
    }))
      .filter(({ match }) => match.rescuesExpiring.length > 0)
      .sort((a, b) => b.match.rescuesExpiring.length - a.match.rescuesExpiring.length || b.match.availableCount - a.match.availableCount)
      .slice(0, 6);

    if (!rescueMatches.length) {
      rescueContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">${ICONS.emptyDone}</div>
          <h3>No urgent rescue recipes needed</h3>
          <p>None of your fridge items are expiring today or in the next 3 days.</p>
        </div>
      `;
    } else {
      rescueContainer.innerHTML = rescueMatches
        .map(({ recipe, match }) => buildRecipeCardHTML(recipe, `Uses: ${match.rescuesExpiring.slice(0, 2).join(", ")}`))
        .join("");
    }
  }

  /* ==================== 5. RENDER FAVOURITES ==================== */
  function renderFavourites() {
    const grid = document.getElementById("favourites-grid");
    const empty = document.getElementById("favourites-empty");
    const favRecipes = RECIPES.filter((r) => state.favourites.includes(r.id));

    if (!favRecipes.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    grid.innerHTML = favRecipes.map((r) => buildRecipeCardHTML(r)).join("");
  }

  /* ==================== 6. RENDER BUDGET MEALS ==================== */
  function renderBudget() {
    const filter = state.budgetFilter;
    const filtered = RECIPES.filter((r) => {
      if (filter === "under50") return r.estimatedCost <= 50;
      if (filter === "under100") return r.estimatedCost <= 100;
      if (filter === "low-breakfast") return r.categories.includes("Breakfast") && r.estimatedCost <= 70;
      if (filter === "affordable-lunch") return r.categories.includes("Lunch") && r.estimatedCost <= 100;
      if (filter === "simple-dinner") return r.categories.includes("Dinner") && r.estimatedCost <= 100;
      return r.estimatedCost <= 100;
    }).sort((a, b) => a.estimatedCost - b.estimatedCost);

    const grid = document.getElementById("budget-grid");
    grid.innerHTML = filtered
      .map((r) => {
        const perServing = Math.round(r.estimatedCost / r.servings);
        return buildRecipeCardHTML(r, `₹${perServing}/serving`);
      })
      .join("");
  }

  /* ==================== 8. RENDER PROFILE ==================== */
  function renderProfile() {
    const name = state.profile.name?.trim() || "Home Chef";
    const initials = name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("") || "FC";

    document.getElementById("profile-avatar-initials").textContent = initials;
    document.getElementById("profile-display-name").textContent = name;
    document.getElementById("profile-display-meta").textContent = `${state.profile.diet} · ${state.profile.servings} Servings Default`;

    document.getElementById("profile-name").value = name;
    document.getElementById("profile-diet").value = state.profile.diet;
    document.getElementById("profile-servings").value = state.profile.servings;
    document.getElementById("profile-budget").value = state.profile.budget;

    const readyMatches = RECIPES.filter((r) => analyzeRecipeMatch(r).matchPercent >= 50).length;
    const expiringSoon = state.ingredients.filter((i) => {
      const s = getExpiryInfo(i.expiryDate).status;
      return s === "today" || s === "soon" || s === "expired";
    }).length;

    document.getElementById("profile-stat-fridge").textContent = String(state.ingredients.length);
    document.getElementById("profile-stat-favs").textContent = String(state.favourites.length);
    document.getElementById("profile-stat-matches").textContent = String(readyMatches);
    document.getElementById("profile-stat-expiring").textContent = String(expiringSoon);
  }

  function renderActiveView() {
    updateBadges();
    switch (state.currentView) {
      case "home":
        renderHome();
        break;
      case "fridge":
        renderFridge();
        break;
      case "recipes":
        renderRecipes();
        break;
      case "expiry":
        renderExpiry();
        break;
      case "favourites":
        renderFavourites();
        break;
      case "budget":
        renderBudget();
        break;
      case "profile":
        renderProfile();
        break;
      default:
        break;
    }
  }

  /* ==================== MODALS: INGREDIENT ADD/EDIT ==================== */
  function openIngredientModal(ingredient = null) {
    const modal = document.getElementById("ingredient-modal");
    const title = document.getElementById("ingredient-modal-title");
    const errBox = document.getElementById("ing-form-error");
    errBox.hidden = true;
    errBox.textContent = "";

    if (ingredient) {
      title.textContent = "Edit Ingredient";
      document.getElementById("ing-id").value = ingredient.id;
      document.getElementById("ing-name").value = ingredient.name;
      document.getElementById("ing-category").value = ingredient.category;
      document.getElementById("ing-qty").value = ingredient.quantity;
      document.getElementById("ing-unit").value = ingredient.unit;
      document.getElementById("ing-expiry").value = ingredient.expiryDate;
    } else {
      title.textContent = "Add Ingredient";
      document.getElementById("ing-id").value = "";
      document.getElementById("ing-name").value = "";
      document.getElementById("ing-category").value = "Vegetables";
      document.getElementById("ing-qty").value = "1";
      document.getElementById("ing-unit").value = "pcs";
      document.getElementById("ing-expiry").value = offsetDateYMD(5);
    }

    modal.hidden = false;
    document.getElementById("ing-name").focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.hidden = true;
  }

  function handleIngredientSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("ing-id").value.trim();
    const name = document.getElementById("ing-name").value.trim();
    const category = document.getElementById("ing-category").value;
    const qtyRaw = Number(document.getElementById("ing-qty").value);
    const unit = document.getElementById("ing-unit").value;
    const expiryDate = document.getElementById("ing-expiry").value;
    const errBox = document.getElementById("ing-form-error");

    if (!name || name.length < 2) {
      errBox.textContent = "Please enter a valid ingredient name (at least 2 characters).";
      errBox.hidden = false;
      return;
    }
    if (!Number.isFinite(qtyRaw) || qtyRaw <= 0) {
      errBox.textContent = "Quantity must be greater than 0.";
      errBox.hidden = false;
      return;
    }
    if (!parseLocalYMD(expiryDate)) {
      errBox.textContent = "Please select a valid expiry date.";
      errBox.hidden = false;
      return;
    }

    if (id) {
      const idx = state.ingredients.findIndex((i) => i.id === id);
      if (idx !== -1) {
        state.ingredients[idx] = {
          ...state.ingredients[idx],
          name,
          category,
          quantity: qtyRaw,
          unit,
          expiryDate
        };
        showToast(`Updated ${name} in My Fridge`, "success");
      }
    } else {
      state.ingredients.unshift({
        id: `ing-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name,
        category,
        quantity: qtyRaw,
        unit,
        expiryDate,
        createdAt: Date.now()
      });
      showToast(`Added ${name} to My Fridge`, "success");
    }

    saveIngredients();
    closeModal("ingredient-modal");
    renderActiveView();
  }

  function deleteIngredient(id) {
    const target = state.ingredients.find((i) => i.id === id);
    if (!target) return;
    state.ingredients = state.ingredients.filter((i) => i.id !== id);
    saveIngredients();
    showToast(`Removed ${target.name} from My Fridge`, "warn");
    renderActiveView();
  }

  /* ==================== MODALS: RECIPE DETAILS ==================== */
  function openRecipeDetails(recipeId) {
    const recipe = RECIPES.find((r) => r.id === Number(recipeId));
    if (!recipe) return;

    const match = analyzeRecipeMatch(recipe);
    const isFav = state.favourites.includes(recipe.id);
    const modal = document.getElementById("recipe-modal");
    const content = document.getElementById("recipe-modal-content");

    content.innerHTML = `
      <div class="recipe-detail-hero">
        <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.name)}" />
      </div>
      <div class="recipe-detail-body">
        <div class="recipe-detail-header">
          <div>
            <div class="recipe-tags-row" style="margin-bottom:0.5rem;">
              ${recipe.categories.map((c) => `<span class="tag-pill">${escapeHtml(c)}</span>`).join("")}
            </div>
            <h2 id="recipe-modal-title">${escapeHtml(recipe.name)}</h2>
            <p class="muted-text" style="margin:0;">${escapeHtml(recipe.description)}</p>
          </div>
          <button type="button" class="btn ${isFav ? "btn-cream" : "btn-primary"}" data-fav-toggle="${recipe.id}" id="detail-fav-btn">
            ${isFav ? `<span>${ICONS.heartOn} Saved in Favourites</span>` : `<span>${ICONS.heart} Add to Favourites</span>`}
          </button>
        </div>

        <div class="recipe-specs-grid">
          <div class="spec-box">
            <small>Prep Time</small>
            <strong>${recipe.prepTime} mins</strong>
          </div>
          <div class="spec-box">
            <small>Cooking Time</small>
            <strong>${recipe.cookTime} mins</strong>
          </div>
          <div class="spec-box">
            <small>Servings</small>
            <strong>${recipe.servings} people</strong>
          </div>
          <div class="spec-box">
            <small>Difficulty · Cost</small>
            <strong>${escapeHtml(recipe.difficulty)} · ₹${recipe.estimatedCost}</strong>
          </div>
        </div>

        <div class="comparison-panel">
          <div class="comparison-summary">
            <h3 style="margin:0; font-size:1.15rem;">Ingredients Check (${match.totalCount} Required)</h3>
            <div class="comparison-counts">
              <span class="count-pill-avail">${ICONS.check} ${match.availableCount} Available</span>
              <span class="count-pill-miss">${ICONS.warn} ${match.missingCount} Missing</span>
            </div>
          </div>
          <div class="comparison-progress">
            <div class="comparison-progress-bar" style="width:${match.matchPercent}%;"></div>
          </div>

          <div class="comparison-columns">
            <div>
              <strong style="font-size:0.86rem; color:var(--green-900);">Available in My Fridge (${match.availableCount})</strong>
              <ul class="ing-check-list">
                ${
                  match.available.length
                    ? match.available.map((i) => `<li class="ing-check-item is-avail"><span>${ICONS.check}</span><span>${escapeHtml(i.name)} — ${escapeHtml(i.amount)}</span></li>`).join("")
                    : `<li class="muted-text">No matching ingredients found in your fridge yet.</li>`
                }
              </ul>
            </div>
            <div>
              <strong style="font-size:0.86rem; color:var(--amber-700);">Missing Ingredients (${match.missingCount})</strong>
              <ul class="ing-check-list">
                ${
                  match.missing.length
                    ? match.missing.map((i) => `<li class="ing-check-item is-miss"><span>${ICONS.warn}</span><span>${escapeHtml(i.name)} — ${escapeHtml(i.amount)}</span></li>`).join("")
                    : `<li class="ing-check-item is-avail"><span>${ICONS.party}</span><span>You have every single ingredient!</span></li>`
                }
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h3 style="font-size:1.2rem;">Step-by-Step Cooking Instructions</h3>
          <p class="muted-text" style="font-size:0.84rem; margin-bottom:0.4rem;">Tap any step to mark it complete while cooking.</p>
          <ol class="steps-list">
            ${recipe.instructions.map((step, idx) => `
              <li class="step-item" data-toggle-step="true">
                <span class="step-num">${idx + 1}</span>
                <span>${escapeHtml(step)}</span>
              </li>
            `).join("")}
          </ol>
        </div>
      </div>
    `;

    modal.hidden = false;
  }

  /* ==================== MODALS: SURPRISE ME ==================== */
  function pickRandomRecipe() {
    const candidates = RECIPES.filter((r) => r.id !== state.lastSurpriseId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || RECIPES[0];
    state.lastSurpriseId = chosen.id;
    return chosen;
  }

  function openSurpriseModal() {
    const recipe = pickRandomRecipe();
    const match = analyzeRecipeMatch(recipe);
    const isFav = state.favourites.includes(recipe.id);
    const modal = document.getElementById("surprise-modal");
    const content = document.getElementById("surprise-modal-content");

    content.innerHTML = `
      <div class="surprise-card">
        <div class="surprise-img-wrap">
          <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.name)}" />
        </div>
        <div>
          <div class="recipe-tags-row" style="margin-bottom:0.4rem;">
            ${recipe.categories.map((c) => `<span class="tag-pill">${escapeHtml(c)}</span>`).join("")}
          </div>
          <h3 style="font-size:1.45rem;">${escapeHtml(recipe.name)}</h3>
          <p class="muted-text" style="margin-bottom:0.65rem;">${escapeHtml(recipe.description)}</p>
          <div class="comparison-counts">
            <span class="count-pill-avail">${ICONS.check} ${match.availableCount} Available in Fridge</span>
            <span class="count-pill-miss">${match.missingCount} Missing</span>
            <span class="tag-pill">${ICONS.timer} ${recipe.prepTime + recipe.cookTime} min</span>
          </div>
        </div>

        <div class="comparison-panel" style="margin-bottom:0;">
          <strong style="font-size:0.88rem; color:var(--green-900);">Available Ingredients You Already Have</strong>
          <ul class="ing-check-list">
            ${
              match.available.length
                ? match.available.map((i) => `<li class="ing-check-item is-avail"><span>${ICONS.check}</span><span>${escapeHtml(i.name)} (${escapeHtml(i.amount)})</span></li>`).join("")
                : `<li class="muted-text">None matched in your fridge right now — great time to stock up!</li>`
            }
          </ul>
        </div>

        <div>
          <strong style="font-size:0.95rem;">Cooking Instructions</strong>
          <ol class="steps-list">
            ${recipe.instructions.map((s, i) => `
              <li class="step-item">
                <span class="step-num">${i + 1}</span>
                <span>${escapeHtml(s)}</span>
              </li>
            `).join("")}
          </ol>
        </div>

        <div class="surprise-actions">
          <button type="button" class="btn btn-primary" id="btn-surprise-again">${ICONS.dices} Surprise Me Again</button>
          <button type="button" class="btn btn-outline" id="btn-surprise-details" data-recipe-id="${recipe.id}">Full Recipe Details</button>
          <button type="button" class="btn btn-cream" data-fav-toggle="${recipe.id}">
            ${isFav ? `<span>${ICONS.heartOn} Saved</span>` : `<span>${ICONS.heart} Save</span>`}
          </button>
        </div>
      </div>
    `;

    modal.hidden = false;
  }

  /* ==================== FAVOURITES TOGGLE ==================== */
  function toggleFavourite(recipeId) {
    const id = Number(recipeId);
    const recipe = RECIPES.find((r) => r.id === id);
    if (!recipe) return;

    const exists = state.favourites.includes(id);
    if (exists) {
      state.favourites = state.favourites.filter((fid) => fid !== id);
      showToast(`Removed "${recipe.name}" from Favourites`, "warn");
    } else {
      state.favourites.push(id);
      showToast(`Saved "${recipe.name}" to Favourites`, "success");
    }
    saveFavourites();
    renderActiveView();

    // Update modal button if open
    const detailBtn = document.getElementById("detail-fav-btn");
    if (detailBtn && Number(detailBtn.dataset.favToggle) === id) {
      const nowSaved = !exists;
      detailBtn.className = `btn ${nowSaved ? "btn-cream" : "btn-primary"}`;
      detailBtn.innerHTML = nowSaved ? `<span>${ICONS.heartOn} Saved in Favourites</span>` : `<span>${ICONS.heart} Add to Favourites</span>`;
    }
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", (e) => {
      // Navigation buttons
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        e.preventDefault();
        navigateTo(navBtn.dataset.nav);
        return;
      }

      // Favourite toggle button (must check before recipe card click)
      const favBtn = e.target.closest("[data-fav-toggle]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavourite(favBtn.dataset.favToggle);
        if (!document.getElementById("surprise-modal").hidden && favBtn.closest("#surprise-modal")) {
          const id = Number(favBtn.dataset.favToggle);
          favBtn.innerHTML = state.favourites.includes(id) ? `<span>${ICONS.heartOn} Saved</span>` : `<span>${ICONS.heart} Save</span>`;
        }
        return;
      }

      // Edit / Delete ingredient
      const editBtn = e.target.closest("[data-edit-ing]");
      if (editBtn) {
        const ing = state.ingredients.find((i) => i.id === editBtn.dataset.editIng);
        if (ing) openIngredientModal(ing);
        return;
      }

      const delBtn = e.target.closest("[data-delete-ing]");
      if (delBtn) {
        deleteIngredient(delBtn.dataset.deleteIng);
        return;
      }

      // Close modal buttons or backdrop click
      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList.contains("modal-backdrop")) {
        e.target.hidden = true;
        return;
      }

      // Quick date presets in ingredient form
      const quickDate = e.target.closest("[data-days]");
      if (quickDate) {
        document.getElementById("ing-expiry").value = offsetDateYMD(Number(quickDate.dataset.days));
        return;
      }

      // Step completion toggle inside recipe details
      const stepItem = e.target.closest("[data-toggle-step]");
      if (stepItem) {
        stepItem.classList.toggle("done");
        return;
      }

      // Surprise Me Again / Full Details inside Surprise modal
      if (e.target.id === "btn-surprise-again") {
        openSurpriseModal();
        return;
      }
      if (e.target.id === "btn-surprise-details") {
        const rId = e.target.dataset.recipeId;
        closeModal("surprise-modal");
        openRecipeDetails(rId);
        return;
      }

      // Open Recipe Details from any recipe card or button with data-recipe-id
      const recipeTrigger = e.target.closest("[data-recipe-id]");
      if (recipeTrigger) {
        openRecipeDetails(recipeTrigger.dataset.recipeId);
      }
    });

    // Keyboard accessibility for recipe cards
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["ingredient-modal", "recipe-modal", "surprise-modal"].forEach(closeModal);
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.matches(".recipe-card[data-recipe-id]")) {
        e.preventDefault();
        openRecipeDetails(e.target.dataset.recipeId);
      }
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const open = mobileNav.hidden;
        mobileNav.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    // Hero & Header CTAs
    document.getElementById("hero-explore-fridge")?.addEventListener("click", () => navigateTo("fridge"));
    document.getElementById("hero-find-recipes")?.addEventListener("click", () => {
      state.recipeFilter.sort = "match";
      document.getElementById("recipe-sort").value = "match";
      navigateTo("recipes");
    });
    document.getElementById("hero-surprise-btn")?.addEventListener("click", openSurpriseModal);
    document.getElementById("header-surprise-btn")?.addEventListener("click", openSurpriseModal);
    document.getElementById("mobile-surprise-btn")?.addEventListener("click", () => {
      closeMobileMenu();
      openSurpriseModal();
    });

    // Fridge Add & Filters
    document.getElementById("btn-open-add-ingredient")?.addEventListener("click", () => openIngredientModal());
    document.getElementById("btn-empty-add-ingredient")?.addEventListener("click", () => openIngredientModal());
    document.getElementById("btn-expiry-add-ingredient")?.addEventListener("click", () => openIngredientModal());
    document.getElementById("ingredient-form")?.addEventListener("submit", handleIngredientSubmit);

    document.getElementById("fridge-search")?.addEventListener("input", (e) => {
      state.fridgeFilter.search = e.target.value;
      renderFridge();
    });
    document.getElementById("fridge-sort")?.addEventListener("change", (e) => {
      state.fridgeFilter.sort = e.target.value;
      renderFridge();
    });
    document.getElementById("fridge-category-filters")?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-category]");
      if (!chip) return;
      state.fridgeFilter.category = chip.dataset.category;
      document.querySelectorAll("#fridge-category-filters .filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderFridge();
    });

    // Find Recipes Controls & "Find My Recipes" button
    document.getElementById("btn-find-my-recipes")?.addEventListener("click", () => {
      state.recipeFilter.sort = "match";
      document.getElementById("recipe-sort").value = "match";
      renderRecipes();
      document.getElementById("recipes-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Matched ${RECIPES.length} recipes with your ${state.ingredients.length} fridge ingredients!`, "success");
    });

    document.getElementById("recipe-search")?.addEventListener("input", (e) => {
      state.recipeFilter.search = e.target.value;
      renderRecipes();
    });
    document.getElementById("recipe-time-filter")?.addEventListener("change", (e) => {
      state.recipeFilter.time = e.target.value;
      renderRecipes();
    });
    document.getElementById("recipe-sort")?.addEventListener("change", (e) => {
      state.recipeFilter.sort = e.target.value;
      renderRecipes();
    });
    document.getElementById("recipe-category-filters")?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-category]");
      if (!chip) return;
      state.recipeFilter.category = chip.dataset.category;
      document.querySelectorAll("#recipe-category-filters .filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderRecipes();
    });

    const resetRecipeFilters = () => {
      state.recipeFilter = { search: "", category: "All", time: "all", sort: "match", fridgeMatchHighlight: true };
      document.getElementById("recipe-search").value = "";
      document.getElementById("recipe-time-filter").value = "all";
      document.getElementById("recipe-sort").value = "match";
      document.querySelectorAll("#recipe-category-filters .filter-chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.category === "All");
      });
      renderRecipes();
    };
    document.getElementById("btn-reset-recipe-filters")?.addEventListener("click", resetRecipeFilters);
    document.getElementById("btn-clear-recipe-empty")?.addEventListener("click", resetRecipeFilters);

    // Expiry Tracker filters & KPI shortcuts
    const setExpiryFilter = (status) => {
      state.expiryFilter = status;
      document.querySelectorAll("#expiry-filter-tabs .filter-chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.status === status);
      });
      renderExpiry();
    };
    document.getElementById("expiry-filter-tabs")?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-status]");
      if (chip) setExpiryFilter(chip.dataset.status);
    });
    document.querySelectorAll("[data-expiry-filter]").forEach((card) => {
      card.addEventListener("click", () => setExpiryFilter(card.dataset.expiryFilter));
    });

    // Budget Meals filters
    document.getElementById("budget-filters")?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-budget]");
      if (!chip) return;
      state.budgetFilter = chip.dataset.budget;
      document.querySelectorAll("#budget-filters .filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderBudget();
    });

    // About Contact Form (Frontend-only)
    document.getElementById("contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value;
      const message = document.getElementById("contact-message").value.trim();
      const feedback = document.getElementById("contact-form-feedback");

      if (!name || !email.includes("@") || message.length < 5) {
        feedback.style.color = "var(--red-700)";
        feedback.textContent = "Please fill in your name, a valid email address, and a brief message.";
        return;
      }

      const log = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACT) || "[]");
      log.push({ name, email, subject, message, sentAt: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(log));

      feedback.style.color = "var(--green-700)";
      feedback.textContent = `Thanks, ${name}! Your "${subject}" message has been recorded locally.`;
      e.target.reset();
      showToast("Message sent successfully!", "success");
    });

    // Profile Form & Data Management
    document.getElementById("profile-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("profile-name").value.trim() || "Home Chef";
      const diet = document.getElementById("profile-diet").value;
      const servings = Math.max(1, Math.min(12, Number(document.getElementById("profile-servings").value) || 2));
      const budget = Math.max(20, Number(document.getElementById("profile-budget").value) || 100);

      state.profile = { name, diet, servings, budget };
      saveProfile();
      renderProfile();
      showToast("Chef profile saved!", "success");
    });

    document.getElementById("btn-export-data")?.addEventListener("click", () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        profile: state.profile,
        ingredients: state.ingredients,
        favourites: state.favourites
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `fridgechef-backup-${formatDateYMD(new Date())}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported FridgeChef data as JSON", "success");
    });

    document.getElementById("btn-reset-demo-data")?.addEventListener("click", () => {
      state.ingredients = createSampleIngredients();
      state.favourites = [1, 2];
      saveIngredients();
      saveFavourites();
      renderActiveView();
      showToast("Sample fridge inventory restored!", "success");
    });

    document.getElementById("btn-clear-fridge")?.addEventListener("click", () => {
      state.ingredients = [];
      saveIngredients();
      renderActiveView();
      showToast("Fridge inventory cleared.", "warn");
    });
  }

  /* ==================== INITIALIZATION ==================== */
  function init() {
    loadState();
    bindEvents();

    const hash = window.location.hash.replace("#", "").toLowerCase();
    const initialView = VALID_VIEWS.includes(hash) ? hash : "home";
    navigateTo(initialView, { skipScroll: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
