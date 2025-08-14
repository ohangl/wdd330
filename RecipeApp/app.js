
import * as apiService from './apiService.js';
import * as dataManager from './dataManager.js';
import * as dom from './dom.js';
import * as utils from './utils.js'; 


let allRecipes = [];


function setupEventListeners() {
    // Navigation
    document.getElementById('home-btn').addEventListener('click', handleShowHome);
    document.getElementById('add-recipe-btn').addEventListener('click', () => dom.showView('recipe-submission-view'));

    // Recipe Interaction
    document.getElementById('recipe-list').addEventListener('click', handleRecipeClick);
    
    // Form Submission 
    document.getElementById('submission-form').addEventListener('submit', handleRecipeSubmit);

    // Search and Filter
    document.getElementById('search-bar').addEventListener('input', handleSearchAndFilter);
    document.getElementById('category-filter').addEventListener('change', handleSearchAndFilter);
}


async function handleRecipeClick(event) {
    const card = event.target.closest('.recipe-card');
    if (card) {
        const recipeId = card.dataset.id;
        const recipe = allRecipes.find(r => r.id.toString() === recipeId);
        if (recipe) {
            dom.displayRecipeDetail(recipe);
            dom.showView('recipe-detail-view');
            const imageUrl = await apiService.fetchImage(recipe.name);
            dom.updateDetailImage(imageUrl);
        }
    }
}

async function handleRecipeSubmit(event) {
    event.preventDefault();
    const newRecipe = dataManager.getRecipeFromForm();
    dataManager.saveRecipe(newRecipe);
    allRecipes.push(newRecipe); 
    dom.showFeedback('Recipe submitted successfully!', 'success'); 
    document.getElementById('submission-form').reset();
    handleShowHome();
}

function handleSearchAndFilter() {
    const searchTerm = document.getElementById('search-bar').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    
    const filteredRecipes = allRecipes.filter(recipe => {
        const nameMatch = recipe.name.toLowerCase().includes(searchTerm);
        const ingredientsMatch = Array.isArray(recipe.ingredients) 
            ? recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
            : recipe.ingredients.toLowerCase().includes(searchTerm);
        
        const categoryMatch = category === 'all' || recipe.category === category;

        return (nameMatch || ingredientsMatch) && categoryMatch;
    });

    dom.displayRecipes(filteredRecipes);
}

function handleShowHome() {
    dom.showView('recipe-list-view');
    dom.displayRecipes(allRecipes);
}

// --- INITIALIZATION ---
async function init() {
    setupEventListeners();
    dom.showFeedback('Loading recipes...', 'success');
    try {
        const localRecipes = dataManager.loadRecipes(); // Load user-submitted recipes [cite: 27]
        const apiRecipes = await apiService.fetchInitialRecipes(); // Fetch from TheMealDB [cite: 24]
        
        allRecipes = [...localRecipes, ...apiRecipes.slice(localRecipes.length)]; // Prevents duplicates on reload
        
        if (allRecipes.length > 0) {
            dom.displayRecipes(allRecipes);
            document.getElementById('user-feedback').classList.add('hidden');
        } else {
            dom.showFeedback('No recipes found. Try adding one!', 'error'); // [cite: 81]
        }
    } catch (error) {
        console.error("Initialization failed:", error);
        dom.showFeedback('Failed to load recipes. Please try again later.', 'error'); // [cite: 81]
    }
}

// Start the application
init();