const RecipeApp = (() => {
    // Private variables
    let currentFilter = 'all';
    let currentSort = 'name';
    let recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            difficulty: "medium",
            time: 30,
            image: "https://images.unsplash.com/photo-1551892376-3e003fb76c4d?w=400",
            ingredients: [
                "400g spaghetti",
                "200g pancetta or guanciale",
                "2 large eggs",
                "1 cup grated Pecorino Romano cheese",
                "Freshly ground black pepper",
                "Salt"
            ],
            steps: [
                "Bring a large pot of salted water to boil",
                "Cook spaghetti according to package directions until al dente",
                {
                    text: "Prepare the sauce",
                    substeps: [
                        "In a large skillet, cook pancetta over medium heat until crispy",
                        "In a bowl, whisk together eggs and cheese",
                        "Reserve 1 cup of pasta water before draining"
                    ]
                },
                "Combine pasta with pancetta in the skillet",
                "Remove from heat and quickly stir in egg mixture",
                "Add pasta water gradually until sauce reaches desired consistency",
                "Season with black pepper and serve immediately"
            ]
        },
        {
            id: 2,
            title: "Chicken Stir-Fry",
            difficulty: "easy",
            time: 20,
            image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            ingredients: [
                "500g chicken breast, sliced",
                "2 cups mixed vegetables (broccoli, bell peppers, carrots)",
                "3 tbsp soy sauce",
                "2 tbsp vegetable oil",
                "2 cloves garlic, minced",
                "1 tbsp ginger, grated",
                "Cooked rice for serving"
            ],
            steps: [
                "Heat oil in a large wok or skillet over high heat",
                "Add chicken and stir-fry until cooked through",
                "Add garlic and ginger, cook for 30 seconds",
                "Add vegetables and stir-fry for 3-4 minutes",
                "Pour in soy sauce and toss everything together",
                "Serve over cooked rice"
            ]
        },
        {
            id: 3,
            title: "Chocolate Chip Cookies",
            difficulty: "easy",
            time: 25,
            image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400",
            ingredients: [
                "2 1/4 cups all-purpose flour",
                "1 tsp baking soda",
                "1 tsp salt",
                "1 cup butter, softened",
                "3/4 cup granulated sugar",
                "3/4 cup brown sugar",
                "2 large eggs",
                "2 tsp vanilla extract",
                "2 cups chocolate chips"
            ],
            steps: [
                "Preheat oven to 375°F (190°C)",
                {
                    text: "Make the dough",
                    substeps: [
                        "Cream together butter and sugars until light and fluffy",
                        "Beat in eggs one at a time, then vanilla",
                        "In separate bowl, whisk flour, baking soda, and salt",
                        "Gradually mix dry ingredients into wet mixture"
                    ]
                },
                "Stir in chocolate chips",
                "Drop rounded tablespoons of dough onto ungreased baking sheets",
                "Bake for 9-11 minutes until golden brown",
                "Cool on baking sheet for 2 minutes before transferring to wire rack"
            ]
        },
        {
            id: 4,
            title: "Beef Tacos",
            difficulty: "medium",
            time: 35,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
            ingredients: [
                "1 lb ground beef",
                "8 small tortillas",
                "1 onion, diced",
                "2 cloves garlic, minced",
                "1 tbsp chili powder",
                "1 tsp cumin",
                "1 tsp paprika",
                "Salt and pepper",
                "Toppings: lettuce, cheese, tomato, sour cream"
            ],
            steps: [
                "Heat a large skillet over medium-high heat",
                "Add ground beef and cook until browned, breaking up with spoon",
                "Add onion and garlic, cook until softened",
                "Stir in spices and cook for 1-2 minutes",
                "Warm tortillas according to package directions",
                "Assemble tacos with beef and desired toppings"
            ]
        },
        {
            id: 5,
            title: "Caesar Salad",
            difficulty: "easy",
            time: 15,
            image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400",
            ingredients: [
                "1 large romaine lettuce head",
                "1/2 cup croutons",
                "1/4 cup grated Parmesan cheese",
                "3 tbsp Caesar dressing",
                "1 tbsp olive oil",
                "Salt and pepper",
                "Optional: grilled chicken or anchovies"
            ],
            steps: [
                "Wash and chop romaine lettuce into bite-sized pieces",
                "In a large bowl, toss lettuce with olive oil",
                "Add Caesar dressing and toss to coat evenly",
                "Sprinkle with Parmesan cheese and croutons",
                "Season with salt and pepper to taste",
                "Serve immediately"
            ]
        },
        {
            id: 6,
            title: "Vegetable Curry",
            difficulty: "medium",
            time: 45,
            image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
            ingredients: [
                "2 tbsp vegetable oil",
                "1 onion, chopped",
                "2 cloves garlic, minced",
                "1 tbsp ginger, grated",
                "2 tbsp curry powder",
                "1 can coconut milk",
                "2 cups mixed vegetables (potatoes, carrots, cauliflower)",
                "1 cup chickpeas, drained",
                "Salt to taste",
                "Fresh cilantro for garnish"
            ],
            steps: [
                "Heat oil in a large pot over medium heat",
                "Add onion, garlic, and ginger, cook until softened",
                "Stir in curry powder and cook for 1 minute",
                "Add vegetables and chickpeas, stir to coat",
                "Pour in coconut milk and bring to simmer",
                "Cook for 25-30 minutes until vegetables are tender",
                "Season with salt and garnish with cilantro",
                "Serve with rice or naan bread"
            ]
        },
        {
            id: 7,
            title: "Pancakes",
            difficulty: "easy",
            time: 20,
            image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400",
            ingredients: [
                "1 1/2 cups all-purpose flour",
                "3 1/2 tsp baking powder",
                "1 tsp salt",
                "1 tbsp sugar",
                "1 1/4 cups milk",
                "1 egg",
                "3 tbsp melted butter",
                "Maple syrup for serving"
            ],
            steps: [
                "In a large bowl, whisk together flour, baking powder, salt, and sugar",
                "In another bowl, mix milk, egg, and melted butter",
                "Pour wet ingredients into dry ingredients and stir until just combined",
                "Heat a non-stick skillet over medium heat",
                "Pour 1/4 cup batter onto skillet for each pancake",
                "Cook until bubbles form and edges look set, then flip",
                "Cook for another 1-2 minutes until golden",
                "Serve with maple syrup"
            ]
        },
        {
            id: 8,
            title: "Grilled Cheese Sandwich",
            difficulty: "easy",
            time: 10,
            image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
            ingredients: [
                "2 slices bread",
                "2 slices cheddar cheese",
                "2 tbsp butter",
                "Optional: tomato slices, bacon"
            ],
            steps: [
                "Heat a skillet over medium heat",
                "Butter one side of each bread slice",
                "Place one slice butter-side down in skillet",
                "Add cheese slices on top",
                "Place second bread slice on top, butter-side up",
                "Cook until bottom is golden brown, about 3-4 minutes",
                "Flip and cook until other side is golden and cheese is melted",
                "Serve immediately"
            ]
        }
    ];

    // Private functions
    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card" data-recipe-id="${recipe.id}">
                <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
                <div class="recipe-info">
                    <h3 class="recipe-title">${recipe.title}</h3>
                    <div class="recipe-meta">
                        <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                        <span class="time">${recipe.time} min</span>
                    </div>
                    <div class="recipe-actions">
                        <button class="toggle-btn" data-toggle="steps" data-recipe-id="${recipe.id}">Show Steps</button>
                        <button class="toggle-btn" data-toggle="ingredients" data-recipe-id="${recipe.id}">Show Ingredients</button>
                    </div>
                    <div class="steps-container" data-recipe-id="${recipe.id}">
                        ${createStepsHTML(recipe.steps)}
                    </div>
                    <div class="ingredients-container" data-recipe-id="${recipe.id}">
                        <ul class="ingredients-list">
                            ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    };

    const renderSteps = (steps, level = 0) => {
        return steps.map((step, index) => {
            if (typeof step === 'string') {
                return `<div class="step" style="margin-left: ${level * 20}px;">
                    <span class="step-number">${index + 1}.</span>
                    <span class="step-text">${step}</span>
                </div>`;
            } else {
                return `<div class="step" style="margin-left: ${level * 20}px;">
                    <span class="step-number">${index + 1}.</span>
                    <span class="step-text">${step.text}</span>
                    ${step.substeps ? renderSteps(step.substeps, level + 1) : ''}
                </div>`;
            }
        }).join('');
    };

    const createStepsHTML = (steps) => {
        return `<div class="steps-list">${renderSteps(steps)}</div>`;
    };

    const handleToggleClick = (event) => {
        const button = event.target;
        if (!button.classList.contains('toggle-btn')) return;

        const recipeId = button.dataset.recipeId;
        const toggleType = button.dataset.toggle;
        const container = document.querySelector(`.${toggleType}-container[data-recipe-id="${recipeId}"]`);

        if (container) {
            container.classList.toggle('visible');
            const isVisible = container.classList.contains('visible');
            button.textContent = isVisible ? `Hide ${toggleType.charAt(0).toUpperCase() + toggleType.slice(1)}` : `Show ${toggleType.charAt(0).toUpperCase() + toggleType.slice(1)}`;
        }
    };

    const setupEventListeners = () => {
        const recipeContainer = document.querySelector('.recipe-container');
        recipeContainer.addEventListener('click', handleToggleClick);

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                currentFilter = e.target.dataset.filter;
                updateDisplay();
                updateActiveButtons();
            });
        });

        // Sort select
        document.querySelector('.sort-select').addEventListener('change', (e) => {
            currentSort = e.target.value;
            updateDisplay();
        });
    };

    const updateDisplay = () => {
        let filteredRecipes = recipes;

        if (currentFilter !== 'all') {
            filteredRecipes = recipes.filter(recipe => recipe.difficulty === currentFilter);
        }

        // Sort recipes
        filteredRecipes.sort((a, b) => {
            switch (currentSort) {
                case 'name':
                    return a.title.localeCompare(b.title);
                case 'difficulty':
                    const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
                    return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
                case 'time':
                    return a.time - b.time;
                default:
                    return 0;
            }
        });

        const recipeContainer = document.querySelector('.recipe-container');
        recipeContainer.innerHTML = filteredRecipes.map(createRecipeCard).join('');
    };

    const updateActiveButtons = () => {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === currentFilter);
        });
    };

    // Public API
    return {
        init: () => {
            console.log('RecipeApp initializing...');
            setupEventListeners();
            updateDisplay();
            console.log('RecipeApp ready!');
        },
        updateDisplay: updateDisplay
    };
})();

// Initialize the app
document.addEventListener('DOMContentLoaded', RecipeApp.init);
