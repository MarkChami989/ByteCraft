export const categories = ['Energizing Bowls', 'Salads', 'Lunch Plates']

// [name, price, description, photo keyword, lockOverride]
const rawDishes = {
  'Energizing Bowls': [
    ['Chicken, Buffalo & Blue', '16.00', 'Quinoa, spinach, roasted chicken, buffalo sauce, celery, spiced broccoli, sweet potato, smoked blue cheese', 'wings'],
    ['Guerrilla', '15.00', 'Quinoa, corn, black beans, green pepper, red onion, tortilla chips, cherry tomato, cheddar, hummus, cilantro, jalapeño-lime vinaigrette', 'burrito'],
    ['Boruto', '15.00', 'Wild rice, brown rice, spinach, red cabbage, marinated tofu, shiitake, edamame, sweet potato, radish, cucumber, miso-maple vinaigrette', 'rice'],
    ['Israeli', '16.00', 'Quinoa, falafel, kale, diced beetroot, sweet potato, cherry tomato, chives, goat cheese, hummus, jalapeño-lime vinaigrette', 'falafel'],
    ['Teriyaki Salmon', '17.00', 'Salmon, brown rice, edamame, cucumber, seaweed, sesame, teriyaki glaze', 'salmon'],
    ['Mediterranean Falafel', '14.50', 'Falafel, hummus, tabbouleh, pickled turnip, tahini', 'hummus'],
    ['Southwest Steak', '17.50', 'Steak, black beans, corn, avocado, pico de gallo, chipotle crema', 'steak'],
    ['Thai Peanut Tofu', '14.00', 'Tofu, rice noodles, carrots, red cabbage, peanut sauce, cilantro', 'tofu'],
    ['Harvest Turkey', '15.50', 'Turkey, quinoa, roasted squash, cranberries, kale, maple vinaigrette', 'turkey'],
    ['Korean BBQ Beef', '16.50', 'Bulgogi beef, sticky rice, kimchi, scallion, gochujang', 'beef'],
    ['Green Goddess Chicken', '15.00', 'Chicken, spinach, avocado, cucumber, green goddess dressing', 'chicken'],
    ['Moroccan Spiced Lamb', '18.00', 'Lamb, couscous, apricot, almonds, mint yogurt', 'couscous'],
    ['Buffalo Cauliflower', '13.50', 'Roasted cauliflower, quinoa, celery, blue cheese, buffalo sauce', 'cauliflower'],
    ['Miso Glazed Salmon', '17.50', 'Salmon, soba noodles, bok choy, radish, miso glaze', 'salmon'],
    ['Smoky BBQ Jackfruit', '14.00', 'Jackfruit, black beans, corn, slaw, bbq sauce', 'bbq'],
    ['Pesto Chicken', '15.50', 'Chicken, orzo, cherry tomato, mozzarella, basil pesto', 'pesto'],
    ['Curry Chickpea', '13.00', 'Chickpeas, coconut rice, spinach, cauliflower, curry sauce', 'curry'],
  ],
  Salads: [
    ['Kale Caesar', '12.50', 'Kale, parmesan, croutons, caesar dressing, grilled chicken', 'caesarsalad'],
    ['Greek Village', '12.00', 'Tomato, cucumber, olives, feta, red onion, oregano vinaigrette', 'greeksalad'],
    ['Cobb', '14.00', 'Chicken, egg, bacon, avocado, blue cheese, tomato', 'salad'],
    ['Superfood Kale & Quinoa', '13.00', 'Kale, quinoa, blueberries, almonds, goat cheese', 'kale'],
    ['Southwest Chicken', '13.50', 'Chicken, corn, black beans, pepper jack, tortilla strips', 'chicken'],
    ['Beet & Goat Cheese', '13.00', 'Roasted beets, goat cheese, walnuts, arugula, balsamic', 'beet', 2],
    ['Asian Sesame Chicken', '13.50', 'Chicken, cabbage, carrots, mandarin, sesame dressing', 'chicken'],
    ['Caprese', '12.00', 'Tomato, mozzarella, basil, balsamic glaze', 'caprese'],
    ['Shrimp Avocado', '15.00', 'Shrimp, avocado, mango, cucumber, lime vinaigrette', 'shrimp'],
    ['Spinach Strawberry', '12.00', 'Spinach, strawberry, feta, candied pecans, poppyseed dressing', 'strawberry'],
    ['Buffalo Chicken', '13.50', 'Chicken, romaine, celery, blue cheese, buffalo sauce', 'wings'],
    ['Roasted Veggie Grain', '12.50', 'Farro, roasted vegetables, feta, herb vinaigrette', 'quinoa'],
    ['Tuna Niçoise', '14.50', 'Tuna, egg, green beans, potato, olives', 'tuna'],
    ['Watermelon Feta', '11.50', 'Watermelon, feta, mint, arugula, balsamic', 'watermelon'],
    ['Chopped Italian', '13.00', 'Salami, provolone, chickpeas, pepperoncini, italian dressing', 'antipasto'],
    ['Crispy Tofu Crunch', '12.50', 'Tofu, wonton crisps, cabbage, edamame, ginger dressing', 'tofu'],
    ['Steakhouse Wedge', '14.00', 'Iceberg, steak, blue cheese, bacon, tomato', 'salad'],
  ],
  'Lunch Plates': [
    ['Classic Club Sandwich', '13.00', 'Turkey, bacon, lettuce, tomato, mayo, toasted bread', 'sandwich'],
    ['Grilled Chicken Wrap', '12.50', 'Grilled chicken, lettuce, tomato, cheddar, ranch, tortilla', 'wrap'],
    ['Steak Frites', '18.00', 'Grilled steak, herb butter, crispy fries', 'steak'],
    ['Salmon & Rice Plate', '17.00', 'Grilled salmon, jasmine rice, seasonal vegetables', 'salmon'],
    ['Falafel Pita', '11.50', 'Falafel, hummus, pickles, tahini, warm pita', 'falafel'],
    ['BBQ Pulled Pork Plate', '15.50', 'Pulled pork, bbq sauce, coleslaw, cornbread', 'pulledpork'],
    ['Margherita Flatbread', '12.00', 'Tomato, mozzarella, basil, olive oil', 'pizza'],
    ['Shawarma Plate', '14.50', 'Chicken shawarma, garlic sauce, rice, salad', 'shawarma'],
    ['Fish & Chips', '15.00', 'Battered fish, fries, tartar sauce', 'fishandchips'],
    ['Vegetable Stir Fry', '12.50', 'Seasonal vegetables, tofu, jasmine rice, soy-ginger sauce', 'stirfry'],
    ['Turkey Avocado Sandwich', '12.50', 'Turkey, avocado, lettuce, tomato, sourdough', 'sandwich'],
    ['Chicken Parmesan', '15.50', 'Breaded chicken, marinara, mozzarella, spaghetti', 'chicken'],
    ['Beef Burrito Bowl', '14.00', 'Seasoned beef, rice, beans, salsa, cheese', 'burrito'],
    ['Grilled Veggie Panini', '11.50', 'Zucchini, pepper, mozzarella, pesto, ciabatta', 'panini'],
    ['Teriyaki Chicken Plate', '14.50', 'Teriyaki chicken, steamed rice, broccoli', 'teriyaki'],
    ['Mushroom Risotto', '15.00', 'Arborio rice, wild mushrooms, parmesan, truffle oil', 'risotto'],
  ],
}

export const dishes = Object.entries(rawDishes).flatMap(([category, items]) =>
  items.map(([name, price, description, keyword, lockOverride], index) => ({
    name,
    price,
    description,
    category,
    image: `https://loremflickr.com/400/400/food,${keyword}?lock=${lockOverride ?? index}`,
  })),
)

export const heroDishes = dishes.filter((dish) => dish.category === 'Energizing Bowls').slice(0, 2)

const FALLBACK_IMAGE = 'https://loremflickr.com/400/400/food'

export function handleImageError(e) {
  if (e.target.src !== FALLBACK_IMAGE) {
    e.target.src = FALLBACK_IMAGE
  }
}
