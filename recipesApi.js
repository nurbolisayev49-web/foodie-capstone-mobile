const API = 'https://www.themealdb.com/api/json/v1/1';

const fallbackCategories = ['All', 'Breakfast', 'Chicken', 'Dessert', 'Pasta', 'Seafood', 'Vegan', 'Vegetarian', 'Beef', 'Starter', 'Side', 'Miscellaneous'];
const fallbackMeals = [
  { idMeal: '52772', strMeal: 'Teriyaki Chicken Casserole', strCategory: 'Chicken', strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg', strArea: 'Japanese', strInstructions: 'Preheat oven to 180°C. Combine the rice, chicken, vegetables and teriyaki sauce in a baking dish. Cover and bake until the rice is tender and chicken is cooked through. Finish with spring onions and sesame seeds.' },
  { idMeal: '52804', strMeal: 'Pasta with Tomato & Basil', strCategory: 'Pasta', strMealThumb: 'https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg', strArea: 'Italian', strInstructions: 'Bring a pot of salted water to the boil and cook pasta until al dente. Warm olive oil with garlic, add chopped tomatoes and simmer until soft. Toss with drained pasta, fresh basil and parmesan.' },
  { idMeal: '52977', strMeal: 'Corba', strCategory: 'Vegetarian', strMealThumb: 'https://www.themealdb.com/images/media/meals/58oia61564916529.jpg', strArea: 'Turkish', strInstructions: 'Soften onion in a large pot. Add lentils, vegetables and stock. Simmer until tender, then blend until smooth. Season with lemon, pepper and herbs.' },
];

async function request(path) {
  const response = await fetch(`${API}/${path}`);
  if (!response.ok) throw new Error(`Recipe service returned ${response.status}`);
  const data = await response.json();
  return data;
}

function mealFromApi(meal) {
  if (!meal) return null;
  const ingredients = [];
  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim();
    const measure = meal[`strMeasure${index}`]?.trim();
    if (ingredient) ingredients.push([measure, ingredient].filter(Boolean).join(' '));
  }
  const steps = (meal.strInstructions || '').split(/\n+|(?<=[.!?])\s+/).map((step) => step.trim()).filter((step) => step.length > 12);
  return {
    id: String(meal.idMeal), title: meal.strMeal || 'Untitled recipe', image: meal.strMealThumb || '', category: meal.strCategory || 'Recipe',
    area: meal.strArea || 'World kitchen', ingredients, instructions: steps.length ? steps : [meal.strInstructions || 'See the linked recipe for preparation details.'],
    cookTime: '30 min', servings: '2 servings', calories: '—', difficulty: 'Easy', source: meal.strSource || meal.strYoutube || '',
  };
}

export async function fetchCategories() {
  try {
    const data = await request('categories.php');
    const names = (data.categories || []).map((item) => item.strCategory).filter(Boolean);
    return ['All', ...new Set([...names, 'Vegan', 'Quick'])];
  } catch {
    return fallbackCategories;
  }
}

export async function fetchMeals(category = 'All', query = '') {
  try {
    let data;
    if (query.trim()) data = await request(`search.php?s=${encodeURIComponent(query.trim())}`);
    else if (category === 'All' || category === 'Quick') data = await request('search.php?s=chicken');
    else data = await request(`filter.php?c=${encodeURIComponent(category)}`);
    const meals = (data.meals || []).map(mealFromApi).filter(Boolean);
    if (meals.length) return { meals, source: 'TheMealDB', error: '' };
    return { meals: [], source: 'TheMealDB', error: 'No recipes found for this search. Try another category or phrase.' };
  } catch {
    const fallback = fallbackMeals.map(mealFromApi).filter((meal) => category === 'All' || meal.category.toLowerCase() === category.toLowerCase() || category === 'Quick');
    return { meals: fallback.length ? fallback : fallbackMeals.map(mealFromApi), source: 'Offline sample', error: 'Could not reach TheMealDB. Showing sample recipes instead.' };
  }
}

export async function fetchMealDetails(id) {
  try {
    const data = await request(`lookup.php?i=${encodeURIComponent(id)}`);
    const meal = mealFromApi(data.meals?.[0]);
    if (meal) return meal;
  } catch {
    // The feed card still opens using its cached summary if the detail service is unavailable.
  }
  const sample = fallbackMeals.map(mealFromApi).find((meal) => meal.id === String(id));
  return sample || null;
}
