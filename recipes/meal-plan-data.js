/* This week's dinners, shown on the "This week" tab of the recipe box.
   Update once a week: change start (the Monday) and the seven days.
   recipe is optional: use a recipe's exact name from recipes-data.js and the day links to it. */
const MEAL_PLAN = {
  start: '2026-12-21',
  days: [
    { meal: 'Pesto pasta', note: 'Ingredients on hand' },
    { meal: 'Puttanesca', recipe: 'Puttanesca', note: 'Ingredients on hand; ShopRite pickup 12:00 to 12:30' },
    { meal: "Dad's clam chowder", recipe: "Dad's Clam Chowder (Stovetop)", note: 'With crusty Italian bread; makes enough for Saturday' },
    { meal: 'Prep the breakfast casserole', recipe: 'Make-Ahead Hash Brown Patty Breakfast Casserole', note: 'Christmas Eve dinner at Mom and Dad’s; assemble the casserole at 7 PM' },
    { meal: 'Christmas breakfast casserole', recipe: 'Make-Ahead Hash Brown Patty Breakfast Casserole', note: 'Bake at 8 AM; Christmas dinner at my aunt’s' },
    { meal: 'Chowder leftovers', recipe: "Dad's Clam Chowder (Stovetop)", note: 'Thin with a splash of water when reheating' },
    { meal: 'Ground beef tacos', recipe: 'Ground Beef Tacos', note: 'New recipe' },
  ],
};
