
const recipes = [
    {
        name: "Sweet Potato Waffles",
        tags: ["Waffles", "Sweet Potato", "Side"],
        description: "Savory waffles made with Sweet potato with a hint of Ginger",
        image: "./images/sweet-potato-waffle-md.jpg",
        rating: 4
    },
    {
        name: "Escalope de Poulet a la Creme with steamed green beans (Chicken with Cream)",
        tags: ["Chicken", "Entree"],
        description: "Delicious quick and easy creamy rice dish. The mustard, mushrooms, and lemon all blend together wonderfully",
        image: "./images/escalopes-de-poulet-a-la-creme.webp",
        rating: 4.5
    },
    {
        name: "Oven Roasted potato slices",
        tags: ["Potatoes", "side"],
        description: "Easy and delicious oven roasted potatoes that go great with almost anything.",
        image: "./images/roasted-potatoes.webp",
        rating: 4
    },
    {
        name: "Black Beans and Rice",
        tags: ["Southwest", "entree"],
        description: "Black beans and tomatoes served over a bed of rice. Top with cheese and scoop up with tortilla chips for maximum enjoyment.",
        image: "./images/black-beans-and-rice.jpg",
        rating: 3
    },
    {
        name: "Chicken Curry",
        tags: ["chicken", "entree", "Indian"],
        description: "Quick and easy Chicken curry recipe made with easy to find ingredients.",
        image: "./images/chicken-curry.webp",
        rating: 5
    },
    {
        name: "Chocolate Chip Cookies",
        tags: ["dessert"],
        description: "Delicious soft chocolate chip cookies with coconut.",
        image: "./images/chocolate-chip-cookies.jpg",
        rating: 5
    },
    {
        name: "Gooseberry cake with vanilla cream and crumble",
        tags: ["dessert", "German"],
        description: "This gooseberry cake with crumble is easy to follow, a bit tart and not too sweet. Made up of a cake base, filled with fresh gooseberries and vanilla cream and finished off with crumble that's flavored with vanilla. A must have recipe for gooseberry lovers!!",
        image: "./images/german-gooseberry-cake.jpg",
        rating: 5
    },
    {
        name: "Apple Crisp",
        tags: ["dessert"],
        description: "This apple crisp recipe is a simple yet delicious fall dessert that's great served warm with vanilla ice cream.",
        image: "./images/apple-crisp.jpg",
        rating: 4
    }
];
// Get the elements from the page
const recipeContainer = document.querySelector("#recipeContainer");
const searchForm = document.querySelector(".search");
const searchInput = document.querySelector("#searchInput");
// Display a random recipe when the page loads
const randomIndex = Math.floor(Math.random() * recipes.length);
displayRecipes([recipes[randomIndex]]);
// Display the recipe cards
function displayRecipes(recipeList) {
    recipeContainer.innerHTML = "";
    recipeList.forEach(function(recipe) {
        let stars = "";
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.round(recipe.rating)) {
                stars += '<span aria-hidden="true">⭐</span>';
            } else {
                stars += '<span aria-hidden="true">☆</span>';
            }
        }
        recipeContainer.innerHTML += `
            <section class="recipe">
                <div class="recipe-image">
                    <img src="${recipe.image}" alt="${recipe.name}">
                </div>
                <div class="recipe-content">
                    <div class="recipe-tags">
                        ${recipe.tags.map(function(tag) {
                            return `<span class="tag">${tag}</span>`;
                        }).join("")}
                    </div>
                    <h2>${recipe.name}</h2>
                    <span class="rating" role="img" aria-label="Rating: ${recipe.rating} out of 5 stars">
                        ${stars}
                    </span>
                    <p class="description">${recipe.description}</p>
                </div>
            </section>
        `;
    });
    if (recipeList.length === 0) {
        recipeContainer.innerHTML = "<p>No recipes found. Try another search.</p>";
    }
}
// Search for recipes
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const searchTerm = searchInput.value.toLowerCase();
    const filteredRecipes = recipes.filter(function(recipe) {
        const name = recipe.name.toLowerCase();
        const description = recipe.description.toLowerCase();
        const tags = recipe.tags.join(" ").toLowerCase();
        return name.includes(searchTerm) ||
            description.includes(searchTerm) ||
            tags.includes(searchTerm);
    });
    filteredRecipes.sort(compareFn);
    displayRecipes(filteredRecipes);
});
// Sort recipes alphabetically by name
function compareFn(a, b) {
    if (a.name.toLowerCase() < b.name.toLowerCase()) {
        return -1;
    } else if (a.name.toLowerCase() > b.name.toLowerCase()) {
        return 1;
    }
    return 0;
}