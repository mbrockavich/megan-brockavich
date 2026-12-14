/* This week's dinners, shown on the "This week" tab of the recipe box.
   Update once a week: change start (the Monday) and the seven days.
   recipe is optional: use a recipe's exact name from recipes-data.js and the day links to it. */
const MEAL_PLAN = {
  start: '2026-12-14',
  days: [
    { meal: 'Grilled cheese and soup' },
    { meal: 'Sheet pan kielbasa', recipe: 'Sheet Pan Kielbasa, Potatoes & Broccoli', note: 'Kielbasa, potatoes, broccoli, pepper' },
    { meal: 'Slow cooker turkey chili', recipe: 'Healthy Slow Cooker Turkey Chili', note: 'Start it in the morning' },
    { meal: 'Chicken burrito bowls', recipe: 'Chicken Burrito Bowls', note: 'Rice is on hand' },
    { meal: 'Pizza night', note: 'Frozen DiGiorno' },
    { meal: 'Pesto chicken pasta', note: 'Our pasta and pesto with 1 lb chicken breast; broccoli works in it too' },
    { meal: 'Puttanesca', recipe: 'Puttanesca', note: 'Ingredients on hand; movie night at 6:30' },
  ],
};
