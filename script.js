const catImage = document.getElementById('cat-image');
const loadingSpinner = document.querySelector('.loading-spinner');
const hintText = document.querySelector('.hint');
const likeButton = document.getElementById('like-button');
const likeCountSpan = document.getElementById('like-count');
const catMessage = document.getElementById('cat-message');
const floatingHeartsContainer = document.getElementById('floating-hearts-container');
const surpriseModeContainer = document.getElementById('surprise-mode-container');

const apiKey = 'live_sykpEpjqEcTly9P9c4ncSitQl8AEzoVX4Yb8IwYf3jk6bBS4apRz7Gg1oVC0W19X';
let likeCount = parseInt(localStorage.getItem('catLikes') || '0');
let spacePressCount = 0;
let lastSpacePressTime = 0;

const catLoveMessages = [
    "This cat feels loved 💕",
    "You made this cat happy 🐱",
    "Meow! Thanks for the love!",
    "Purrrfect! Feeling the affection.",
    "What a paw-some human!"
];

likeCountSpan.textContent = likeCount;

async function fetchCatImage() {
    loadingSpinner.classList.add('visible');
    catImage.classList.remove('loaded'); // Start fade-out/scale-down
    catMessage.textContent = ''; // Clear message

    try {
        const headers = new Headers({
            "Content-Type": "application/json",
            "x-api-key": apiKey
        });

        const requestOptions = {
            method: 'GET',
            headers: headers,
            redirect: 'follow'
        };

        const response = await fetch("https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&limit=1", requestOptions);
        const result = await response.json();

        if (result && result.length > 0) {
            catImage.src = result[0].url;
            catImage.onload = () => {
                loadingSpinner.classList.remove('visible');
                catImage.classList.add('loaded'); // End fade-in/scale-up
            };
        } else {
            catImage.src = 'https://via.placeholder.com/600x400?text=No+cat+found';
            loadingSpinner.classList.remove('visible');
            catImage.classList.add('loaded');
        }
    } catch (error) {
        console.error('Error fetching cat image:', error);
        catImage.src = 'https://via.placeholder.com/600x400?text=Error+loading+image';
        loadingSpinner.classList.remove('visible');
        catImage.classList.add('loaded');
    }
}

function showFloatingHeart(x, y) {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = '❤️';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    floatingHeartsContainer.appendChild(heart);

    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

function triggerSurpriseMode() {
    document.body.classList.add('dreamy-background');
    // Option 1: Dreamy background
    setTimeout(() => {
        document.body.classList.remove('dreamy-background');
    }, 3000);

    // Option 2: Falling cats (more complex, but can be added later if needed)
    // for (let i = 0; i < 10; i++) {
    //     const surpriseCat = document.createElement('img');
    //     surpriseCat.classList.add('surprise-cat');
    //     surpriseCat.src = `https://cataas.com/cat?${Math.random()}`; // Random cat image
    //     surpriseCat.style.left = `${Math.random() * 100}vw`;
    //     surpriseCat.style.animationDelay = `${Math.random() * 0.5}s`;
    //     surpriseModeContainer.appendChild(surpriseCat);
    //     surpriseCat.addEventListener('animationend', () => surpriseCat.remove());
    // }
}

// Event Listeners
likeButton.addEventListener('click', (event) => {
    likeCount++;
    localStorage.setItem('catLikes', likeCount);
    likeCountSpan.textContent = likeCount;
    const rect = likeButton.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    showFloatingHeart(x, y);

    const randomMessage = catLoveMessages[Math.floor(Math.random() * catLoveMessages.length)];
    catMessage.textContent = randomMessage;
});

document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        event.preventDefault();
        fetchCatImage();

        const currentTime = new Date().getTime();
        if (currentTime - lastSpacePressTime < 500) { // 500ms threshold for consecutive presses
            spacePressCount++;
        } else {
            spacePressCount = 1;
        }
        lastSpacePressTime = currentTime;

        if (spacePressCount >= 5) {
            triggerSurpriseMode();
            spacePressCount = 0; // Reset after triggering
        }
    }
});

// Initial load
fetchCatImage();
