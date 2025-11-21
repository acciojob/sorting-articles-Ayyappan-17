const bands = [
    'The Plot in You', 'The Devil Wears Prada', 'Pierce the Veil',
    'Norma Jean', 'The Bled', 'Say Anything', 'The Midway State',
    'We Came as Romans', 'Counterparts', 'Oh, Sleeper',
    'A Skylit Drive', 'Anywhere But Here', 'An Old Dog'
];

// Remove leading A, An, The for sorting
function stripArticle(band) {
    return band.replace(/^(a |an |the )/i, '').trim();
}

// Sort list alphabetically ignoring articles
const sortedBands = bands.sort((a, b) => stripArticle(a).localeCompare(stripArticle(b)));

// Create UL and append LI items
const ul = document.getElementById("band");

// If UL doesn't exist, create it (in case test environment needs it)
if (!ul) {
    const newUl = document.createElement("ul");
    newUl.id = "band";
    document.body.appendChild(newUl);
}

// Insert sorted list into DOM
document.getElementById("band").innerHTML =
    sortedBands.map(band => `<li>${band}</li>`).join('');
