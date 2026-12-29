/* This week's dinners, shown on the "This week" tab of the recipe box.
   Update once a week: change start (the Monday) and the seven days.
   recipe is optional: use a recipe's exact name from recipes-data.js and the day links to it. */
const MEAL_PLAN = {
  start: '2026-12-28',
  days: [
    { meal: 'Takeout', note: '' },
    { meal: 'Chowder leftovers', recipe: "Dad's Clam Chowder (Stovetop)", note: 'Thin with a splash of water when reheating' },
    { meal: 'Hot honey BBQ chicken quesadillas', recipe: 'Hot Honey BBQ Chicken Quesadillas', note: 'ShopRite pickup 8:30 to 9:00 AM; rotisserie chicken from the order; BBQ sauce on hand' },
    { meal: 'Crab-stuffed prawns with coleslaw', recipe: 'Crab Cakes', note: 'New Year’s Eve; see the Crab-Stuffed Prawns variation' },
    { meal: 'Pizza, wings and salad', note: 'New Year’s Day; DiGiorno pizzas, hot honey wings, ranch salad kit' },
    { meal: 'Garlic cream pasta with broccoli and peas', recipe: 'Garlic Cream Pasta with Broccoli and Peas', note: '' },
    { meal: 'Taco pasta', recipe: 'Taco Pasta', note: '' },
  ],
};
