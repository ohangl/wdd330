
const UNSPLASH_ACCESS_KEY = 'quxeSBnu1JRh-AYRNy1IgXpxHhzEEuEqXPX2z9cuCQs'; 
const THEMEALDB_RANDOM_URL = 'https://www.themealdb.com/api/json/v1/1/random.php';
const UNSPLASH_SEARCH_URL = 'https://api.unsplash.com/search/photos';


export async function fetchInitialRecipes() {
    const recipes = [];
    try {
        for (let i = 0; i < 10; i++) {
            const response = await fetch(THEMEALDB_RANDOM_URL); // [cite: 35]
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            if (data.meals && data.meals[0]) {
                recipes.push(transformMealDBRecipe(data.meals[0]));
            }
        }
    } catch (error) {
        console.error('Error fetching from TheMealDB:', error); // [cite: 91]
        throw error;
    }
    return recipes;
}


export async function fetchImage(query) {
   
    const defaultImageUrl = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780';
    if (!UNSPLASH_ACCESS_KEY || UNSPLASH_ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY') {
        console.warn("Unsplash API key is missing. Returning default image.");
        return defaultImageUrl;
    }

    try {
        const response = await fetch(`${UNSPLASH_SEARCH_URL}?query=${encodeURIComponent(query)} food&client_id=${UNSPLASH_ACCESS_KEY}`); // [cite: 39]
        if (!response.ok) throw new Error('Unsplash API request failed');
        const data = await response.json();
        return data.results && data.results.length > 0 ? data.results[0].urls.regular : defaultImageUrl;
    } catch (error) {
        console.error('Error fetching from Unsplash:', error); 
        return defaultImageUrl; 
    }
}


function transformMealDBRecipe(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`);
        }
    }
    return {
        id: meal.idMeal,
        name: meal.strMeal,
        description: meal.strInstructions.substring(0, 100) + '...', //  description
        ingredients: ingredients,
        instructions: meal.strInstructions,
        category: meal.strCategory,
        imageUrl: meal.strMealThumb
    };
}