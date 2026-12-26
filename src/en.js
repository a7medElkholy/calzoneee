
const d = {
  chicken: [
    'Calzone dough, pizza sauce, mozzarella, crispy fries, grilled chicken shawarma and garlic sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, Crazy chicken, smoked turkey, corn, cheddar sauce and BBQ sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, zinger chicken and dynamite sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, lettuce, corn, crispy chicken and BBQ sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, chicken strips, cheddar sauce and Flamenco sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, lettuce, Parmigiano chicken, Parmigiano sauce and mayonnaise',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, dynamite chicken and dynamite sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, pesto chicken and pesto sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, Fans chicken, sour cream and guacamole',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, ranch chicken and ranch sauce',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, curry chicken, sour cream and curry',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, special chicken, mixed cheese and special sauce'
  ],

  beef: [
    'Toshka meat, mozzarella, pickles and tomatoes',
    'Calzone dough, pizza sauce, mozzarella, crispy fries, beef burger, lettuce, tomatoes, pickles and burger sauce',
    'Calzone dough, mozzarella cheese, pizza sauce and steak slices with rich gravy sauce'
  ],

  breakfast: [
    'Calzone dough, zaatar, local cucumber, tomatoes, mint and extra zaatar on top',
    'Calzone dough, aged cheese and nigella seeds on top',
    'Calzone dough, Muhammara and mozzarella',
    'Calzone dough, mayonnaise, smoked turkey, tomatoes and lettuce',
    'Calzone dough, labneh, local cucumber, tomatoes, mint, olive oil and sliced olives',
    'Calzone dough, Kiri cheese and honey',
    'Potatoes, lettuce, pickles, tomatoes, mayonnaise and ketchup'
  ],

  pizza: [
    'Pizza dough, ricotta, pepperoni, mozzarella, parmesan, pizza sauce, olive oil and a sprinkle of parmesan',
    'Pizza dough, pizza sauce, mozzarella, parmesan, olive oil and basil',
    'Pizza dough, pizza sauce, fresh mozzarella, basil, cherry tomatoes and parmesan',
    'Pizza dough, pizza sauce, mozzarella, pepperoni and parmesan',
    'Pizza dough, pizza sauce, mozzarella, cheddar, parmesan and sliced olives',
    'Pizza dough, pizza sauce, mozzarella, parmesan and BBQ chicken',
    'Pizza dough, pizza sauce, mozzarella, parmesan and ranch chicken',
    'Pizza dough, pizza sauce, mozzarella, cheddar, parmesan and Roquefort',
    'Pizza dough, pesto and tomato sauce mix, mozzarella, shrimp, crab, parmesan, rocca and olive oil',
    'Pizza dough, truffle sauce, mozzarella, parmesan, truffle oil, mushrooms and rocca leaves',
    'Pizza dough, pizza sauce, mozzarella, basterma, parmesan, cherry tomatoes, olive oil and rocca',
    'Pizza dough, pizza sauce, burrata, parmesan, olive oil, rocca and cherry tomatoes'
  ],

  burger: [
    'Burger bun, beef patty, burger sauce, lettuce, tomatoes and pickles',
    'Burger bun, beef patty, burger sauce, lettuce, tomatoes, pickles and two cheddar slices',
    'Burger bun, fried chicken patty, smoky sauce, lettuce, tomatoes and pickles'
  ],

  pasta: [
    'Olive oil, chicken, garlic, salt, black pepper, cream, pesto sauce, spaghetti and fresh basil',
    'Olive oil, hot pepper, garlic, salt, black pepper, cream, pizza sauce, fresh basil and cherry tomatoes',
    'Olive oil, chicken, garlic, salt, black pepper, cream, mushrooms, linguine and fresh basil',
    'Oven-baked pasta with chicken strips, mozzarella cheese and cream',
    'Spaghetti, bolognese sauce, salt, black pepper, fresh basil and water'
  ],

  sides: [
    'Crispy golden French fries served hot and fresh',
    'Fried crispy onion rings served with ranch sauce',
    'Crispy French fries topped with melted cheese and special sauce',
    'Fried mozzarella sticks served with marinara sauce',
    'French fries served with gravy sauce and mozzarella cheese'
  ],

  salads: [
    'Rocca leaves with cherry tomatoes, fresh mushrooms and parmesan cheese, served with balsamic vinegar and olive oil',
    'A mix of fresh vegetables with feta cheese, black olives and vinaigrette sauce',
    'Iceberg lettuce, Lollo Rosso lettuce and cherry tomatoes with grilled chicken, toasted bread cubes, parmesan cheese and Caesar sauce'
  ],

  desserts: [
    'Calzone filled with rich Nutella and powdered sugar. A delicious treat to finish your meal',
    '',
    '',
    '',
    ''
  ]
}

export default Object.fromEntries(
  Object.entries(d).map(([key, value]) => [key, value])
)
