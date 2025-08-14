const STORAGE_KEY = 'userRecipes';

export function loadRecipes() {
    const recipesJSON = localStorage.getItem(STORAGE_KEY);
    return recipesJSON ? JSON.parse(recipesJSON) : [];
}


export function saveRecipe(newRecipe) {
    const recipes = loadRecipes();
    recipes.push(newRecipe);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}


export function getRecipeFromForm() {
    const ingredientsValue = document.getElementById('recipe-ingredients').value;
    const recipe = {
        id: `user_${Date.now()}`,
        name: document.getElementById('recipe-name').value,
        description: document.getElementById('recipe-description').value,
       
        ingredients: ingredientsValue.split(',').map(item => item.trim()),
        instructions: document.getElementById('recipe-instructions').value,
        category: document.getElementById('recipe-category').value,
        imageUrl: '' 
    };
    return recipe; 
}