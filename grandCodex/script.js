
// MONSTER DATA
const monsters = [
    {
        name: "Death Mouse",
        image: "images/monsters/FR_141_DeathMouse.png",
        category: "Undead",
        description: "A small creature that haunts forgotten places. Despite its size, it is known to bring misfortune to anyone who disturbs its territory.",
        habitat: "Abandoned buildings and forgotten ruins",
        danger: "Low",
        abilities: "Stealth, sudden attacks, and an unsettling presence"
    },
    {
        name: "Ghost Pirate",
        image: "images/monsters/FR_142_GhostPirate.png",
        category: "Undead",
        description: "The lingering spirit of a sailor who never reached the end of their voyage. It wanders in search of treasure and those foolish enough to challenge it.",
        habitat: "Shipwrecks and coastal waters",
        danger: "Moderate",
        abilities: "Spectral attacks and skilled swordsmanship"
    },
    {
        name: "Bunyip",
        image: "images/monsters/FR_143_Bunyip.png",
        category: "Beast",
        description: "A mysterious creature said to lurk beneath dark waters. Few who encounter one can agree on what it truly looks like.",
        habitat: "Swamps, lakes, and deep rivers",
        danger: "High",
        abilities: "Ambush attacks and powerful aquatic movement"
    },
    {
        name: "Flare Wizard",
        image: "images/monsters/FR_144_FlareWizard.png",
        category: "Magic",
        description: "A wandering spellcaster who has devoted their studies to destructive fire magic. Their presence is often marked by scorched ground.",
        habitat: "Ruined towers and abandoned laboratories",
        danger: "High",
        abilities: "Fire magic and ranged spells"
    },
    {
        name: "Black Knight",
        image: "images/monsters/FR_145_BlackKnight.png",
        category: "Humanoid",
        description: "A heavily armored warrior whose identity has been lost to time. It stands guard over places that should remain undisturbed.",
        habitat: "Castles, ruins, and forgotten roads",
        danger: "High",
        abilities: "Heavy armor, swordsmanship, and defensive tactics"
    },
    {
        name: "Melusine",
        image: "images/monsters/FR_146_Melusine.png",
        category: "Aquatic",
        description: "An enchanting water-dwelling being whose beauty hides a dangerous nature. Travelers are warned not to follow its song.",
        habitat: "Lakes, rivers, and hidden springs",
        danger: "Moderate",
        abilities: "Water magic and alluring songs"
    },
    {
        name: "Hellhorn Moose",
        image: "images/monsters/FR_147_HellhornMoose.png",
        category: "Beast",
        description: "A massive forest beast with horns that seem touched by the underworld. Its territory is marked by broken trees and deep hoofprints.",
        habitat: "Dark forests and mountain valleys",
        danger: "High",
        abilities: "Powerful charges and devastating strikes"
    },
    {
        name: "Ghede",
        image: "images/monsters/FR_148_Ghede.png",
        category: "Undead",
        description: "A strange spirit associated with death and the boundary between worlds. Its motives are difficult for the living to understand.",
        habitat: "Graveyards and places of remembrance",
        danger: "Moderate",
        abilities: "Spirit magic and unnatural resilience"
    },
    {
        name: "Mephistopheles",
        image: "images/monsters/FR_149_Mephistopheles.png",
        category: "Demon",
        description: "A cunning demon known for offering tempting bargains. Those who accept its gifts may discover that every promise has a price.",
        habitat: "Cursed chambers and forbidden sanctuaries",
        danger: "Extreme",
        abilities: "Dark magic, deception, and manipulation"
    },
    {
        name: "Thanatos",
        image: "images/monsters/FR_150_Thanatos.png",
        category: "Demon",
        description: "A feared presence associated with the end of life. Few records describe a direct encounter, and fewer still describe a survivor.",
        habitat: "Places touched by powerful dark magic",
        danger: "Extreme",
        abilities: "Death magic and overwhelming power"
    }
];

// CHARACTER DATA
const characters = [
    {
        name: "Royal Academy Student",
        image: "images/characters/FR_191_RoyalAcademyStudent.png",
        category: "Student",
        description: "A student enrolled at the prestigious Royal Academy, where young nobles and talented individuals study the arts of magic, combat, and scholarship.",
        role: "Academy Student",
        affiliation: "Royal Academy",
        abilities: "Basic magical and academic training"
    },
    {
        name: "Scholarship Student",
        image: "images/characters/FR_192_ScholarshipStudent.png",
        category: "Student",
        description: "A talented student who earned a place at the Royal Academy through exceptional ability rather than noble birth.",
        role: "Academy Student",
        affiliation: "Royal Academy",
        abilities: "Determination and specialized training"
    },
    {
        name: "Noble Student Council President",
        image: "images/characters/FR_193_NobleStudentCouncilPresident.png",
        category: "Student",
        description: "A respected noble who leads the student council. Known for maintaining order and upholding the academy's traditions.",
        role: "Student Council President",
        affiliation: "Royal Academy",
        abilities: "Leadership and political influence"
    },
    {
        name: "Dream Transfer Student",
        image: "images/characters/FR_194_DreamTransferStudent.png",
        category: "Student",
        description: "A mysterious newcomer whose arrival at the academy raises questions about their past and the circumstances that brought them there.",
        role: "Transfer Student",
        affiliation: "Royal Academy",
        abilities: "Unknown"
    },
    {
        name: "Reborn Heroine",
        image: "images/characters/FR_195_RebornHeroine.png",
        category: "Adventurer",
        description: "A young woman given another chance at life. With memories and experiences beyond her years, she must decide what kind of future she will create.",
        role: "Adventurer",
        affiliation: "Unknown",
        abilities: "Adaptability and knowledge from a past life"
    },
    {
        name: "Dragon Spear Soldier",
        image: "images/characters/FR_196_DragonSpearSoldier.png",
        category: "Warrior",
        description: "A disciplined soldier trained to wield a spear against formidable enemies. Their fighting style emphasizes reach, timing, and precision.",
        role: "Soldier",
        affiliation: "Unknown",
        abilities: "Spear combat and battlefield tactics"
    },
    {
        name: "Wandering Greatsword Fighter",
        image: "images/characters/FR_197_WanderingGreatswordFighter.png",
        category: "Warrior",
        description: "A traveling fighter who relies on strength and experience. Their greatsword is both a weapon and a reminder of the battles they have survived.",
        role: "Wandering Fighter",
        affiliation: "Independent",
        abilities: "Greatsword combat and physical strength"
    },
    {
        name: "Apprentice Witch",
        image: "images/characters/FR_198_ApprenticeWitch.png",
        category: "Magic",
        description: "A young spellcaster still learning to control her abilities. Her curiosity often leads her into places best left unexplored.",
        role: "Apprentice Witch",
        affiliation: "Unknown",
        abilities: "Developing spellcraft and magical study"
    },
    {
        name: "Star Oracle",
        image: "images/characters/FR_199_StarOracle.png",
        category: "Magic",
        description: "A mysterious figure who studies the heavens for signs of what is to come. Her visions may reveal more than she intends.",
        role: "Oracle",
        affiliation: "Unknown",
        abilities: "Stargazing and prophetic visions"
    },
    {
        name: "Forbidden Magic Heir",
        image: "images/characters/FR_200_ForbiddenMagicHeir.png",
        category: "Magic",
        description: "An heir connected to a legacy of forbidden magic. Their inherited power carries both great potential and serious risks.",
        role: "Magic Heir",
        affiliation: "Unknown",
        abilities: "Forbidden magic"
    }
];


// Elements
const monsterList = document.querySelector("#monster-list");
const characterList = document.querySelector("#character-list");
const monsterSearch = document.querySelector("#monster-search");
const characterSearch = document.querySelector("#character-search");
const monsterFilter = document.querySelector("#monster-filter");
const characterFilter = document.querySelector("#character-filter");
const monsterSort = document.querySelector("#monster-sort");
const characterSort = document.querySelector("#character-sort");
const featuredEntry = document.querySelector("#featured-entry");
const entryDialog = document.querySelector("#entry-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeDialog = document.querySelector("#close-dialog");


// Build category filters
function buildFilters(data, filterElement) {
    const categories = [...new Set(data.map((entry) => entry.category))];

    filterElement.innerHTML = '<option value="all">All Categories</option>';
    categories.sort();
    categories.forEach((category) => {
        filterElement.innerHTML += `
            <option value="${category}">${category}</option>
        `;
    });
}

// Display Entries
function displayEntries(data, container, type) {
    container.innerHTML = "";
    if (data.length === 0) {
        container.innerHTML = "<p>No entries found. Try another search.</p>";
        return;
    }
    data.forEach((entry) => {
        container.innerHTML += `
            <button class="entry-card" type="button" data-name="${entry.name}" data-type="${type}">
                <img src="${entry.image}" alt="${entry.name}">
                <h3>${entry.name}</h3>
                <p>${entry.category}</p>
            </button>
        `;
    });
    const cards = container.querySelectorAll(".entry-card");
    cards.forEach((card) => {
        card.addEventListener("click", () => {
            const name = card.dataset.name;
            openEntry(name, type);
        });
    });
}


// Search, filter, and sort
function updateEntries(data, container, searchElement, filterElement, sortElement, type) {
    let filteredEntries = data;
    const searchText = searchElement.value.toLowerCase();
    const selectedCategory = filterElement.value;
    const selectedSort = sortElement.value;
    // Search by name or description
    filteredEntries = filteredEntries.filter((entry) => {
        return entry.name.toLowerCase().includes(searchText) ||
            entry.description.toLowerCase().includes(searchText);
    });
    // Filter by category
    if (selectedCategory !== "all") {
        filteredEntries = filteredEntries.filter((entry) => {
            return entry.category === selectedCategory;
        });
    }
    // Sort alphabetically
    if (selectedSort === "name") {
        filteredEntries.sort((a, b) => a.name.localeCompare(b.name));
    } else if (selectedSort === "name-desc") {
        filteredEntries.sort((a, b) => b.name.localeCompare(a.name));
    }
    displayEntries(filteredEntries, container, type);
}

// Open details
function openEntry(name, type) {
    let entry;
    if (type === "monster") {
        entry = monsters.find((monster) => monster.name === name);
    } else {
        entry = characters.find((character) => character.name === name);
    }
    if (!entry) {
        return;
    }
    let details = "";
    if (type === "monster") {
        details = `
            <p><strong>Category:</strong> ${entry.category}</p>
            <p><strong>Habitat:</strong> ${entry.habitat}</p>
            <p><strong>Danger Level:</strong> ${entry.danger}</p>
            <p><strong>Abilities:</strong> ${entry.abilities}</p>
        `;
    } else {
        details = `
            <p><strong>Category:</strong> ${entry.category}</p>
            <p><strong>Role:</strong> ${entry.role}</p>
            <p><strong>Affiliation:</strong> ${entry.affiliation}</p>
            <p><strong>Abilities:</strong> ${entry.abilities}</p>
        `;
    }
    dialogContent.innerHTML = `
        <img src="${entry.image}" alt="${entry.name}">
        <h2>${entry.name}</h2>
        <p>${entry.description}</p>
        ${details}
    `;
    entryDialog.showModal();
}


// Display Featured entries
function displayFeatured() {
    const entry = monsters[9];
    featuredEntry.innerHTML = `
        <img src="${entry.image}" alt="${entry.name}">
        <div>
            <p>Featured Bestiary Entry</p>
            <h3>${entry.name}</h3>
            <p>${entry.description}</p>
            <button class="details-button" type="button">Read Entry</button>
        </div>
    `;
    const featuredButton = featuredEntry.querySelector("button");
    featuredButton.addEventListener("click", () => {
        openEntry(entry.name, "monster");
    });
}


// Event listeners
monsterSearch.addEventListener("input", () => {
    updateEntries(monsters, monsterList, monsterSearch, monsterFilter, monsterSort, "monster");
});
monsterFilter.addEventListener("change", () => {
    updateEntries(monsters, monsterList, monsterSearch, monsterFilter, monsterSort, "monster");
});
monsterSort.addEventListener("change", () => {
    updateEntries(monsters, monsterList, monsterSearch, monsterFilter, monsterSort, "monster");
});
characterSearch.addEventListener("input", () => {
    updateEntries(characters, characterList, characterSearch, characterFilter, characterSort, "character");
});
characterFilter.addEventListener("change", () => {
    updateEntries(characters, characterList, characterSearch, characterFilter, characterSort, "character");
});
characterSort.addEventListener("change", () => {
    updateEntries(characters, characterList, characterSearch, characterFilter, characterSort, "character");
});
closeDialog.addEventListener("click", () => {
    entryDialog.close();
});

// Initialize everything
buildFilters(monsters, monsterFilter);
buildFilters(characters, characterFilter);
displayFeatured();
updateEntries(monsters, monsterList, monsterSearch, monsterFilter, monsterSort, "monster");
updateEntries(characters, characterList, characterSearch, characterFilter, characterSort, "character");
