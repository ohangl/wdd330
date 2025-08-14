import { fetchImage } from './apiService.js';

const recipeListView = document.getElementById('recipe-list-view');
const recipeDetailView = document.getElementById('recipe-detail-view');
const recipeSubmissionView = document.getElementById('recipe-submission-view');
const recipeListContainer = document.getElementById('recipe-list');
const feedbackContainer = document.getElementById('user-feedback');


export function displayRecipes(recipes) {
    recipeListContainer.innerHTML = '';
    if (recipes.length === 0) {
        recipeListContainer.innerHTML = '<p>No recipes match your criteria.</p>';
        return;
    }
    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.dataset.id = recipe.id;

        
        card.innerHTML = `
            <img src="${recipe.imageUrl || 'https://via.placeholder.com/300x200.png?text=Loading+Image'}" alt="${recipe.name}">
            <div class="recipe-card-content">
                <h3>${recipe.name}</h3>
                <p>${recipe.description}</p>
            </div>
        `;
        recipeListContainer.appendChild(card);

        
        if (!recipe.imageUrl) {
            fetchImage(recipe.name).then(url => {
                const img = card.querySelector('img');
                if(img) img.src = url;
            });
        }
    });
}


export function displayRecipeDetail(recipe) {
    const ingredientsHtml = Array.isArray(recipe.ingredients)
        ? `<ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>`
        : `<p>${recipe.ingredients}</p>`;

    recipeDetailView.innerHTML = `
        <button id="back-btn" style="margin-bottom: 1rem;">&larr; Back to List</button>
        <h2>${recipe.name}</h2>
        <img id="detail-image" src="https://via.placeholder.com/800x400.png?text=Loading+Image" alt="${recipe.name}">
        <h3>Category: ${recipe.category}</h3>
        <h3>Ingredients</h3>
        ${ingredientsHtml}
        <h3>Instructions</h3>
        <p>${recipe.instructions.replace(/\n/g, '<br>')}</p>
    `;

    document.getElementById('back-btn').addEventListener('click', () => showView('recipe-list-view'));
}

export function updateDetailImage(url) {
    const img = document.getElementById('detail-image');
    if (img) {
        img.src = url;
    }
}


export function showView(viewId) {
    recipeListView.classList.add('hidden');
    recipeDetailView.classList.add('hidden');
    recipeSubmissionView.classList.add('hidden');

    const viewToShow = document.getElementById(viewId);
    if(viewToShow) {
        viewToShow.classList.remove('hidden');
    }

   
    document.getElementById('controls').style.display = viewId === 'recipe-list-view' ? 'flex' : 'none';
}


export function showFeedback(message, type) {
   feedbackContainer.textContent = message;
   feedbackContainer.className = `feedback-message ${type}`;
   feedbackContainer.classList.remove('hidden');
   setTimeout(() => {
       feedbackContainer.classList.add('hidden');
   }, 3000);
}