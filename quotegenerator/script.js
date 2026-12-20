
// ============================================
// QUOTESPACE - BUILT-IN QUOTE LIBRARY
// ============================================

const quotes = {

    affirmations: [
        { text: "I am worthy of love, respect and happiness.", author: "Positive Affirmation" },
        { text: "I believe in myself and my abilities.", author: "Positive Affirmation" },
        { text: "I am becoming the best version of myself.", author: "Positive Affirmation" },
        { text: "I am strong, capable and confident.", author: "Positive Affirmation" },
        { text: "I deserve good things in life.", author: "Positive Affirmation" },
        { text: "I choose to focus on the positive.", author: "Positive Affirmation" },
        { text: "I am proud of how far I have come.", author: "Positive Affirmation" },
        { text: "Every day I grow stronger and wiser.", author: "Positive Affirmation" },
        { text: "I trust myself to make good decisions.", author: "Positive Affirmation" },
        { text: "I am enough just as I am.", author: "Positive Affirmation" },
        { text: "My possibilities are endless.", author: "Positive Affirmation" },
        { text: "I welcome new opportunities into my life.", author: "Positive Affirmation" },
        { text: "I have the courage to follow my dreams.", author: "Positive Affirmation" },
        { text: "I am deserving of peace and joy.", author: "Positive Affirmation" },
        { text: "I can learn from every experience.", author: "Positive Affirmation" },
        { text: "I release what I cannot control.", author: "Positive Affirmation" },
        { text: "I choose progress over perfection.", author: "Positive Affirmation" },
        { text: "I am creating a life I love.", author: "Positive Affirmation" },
        { text: "I have everything I need to take the next step.", author: "Positive Affirmation" },
        { text: "My voice, ideas and dreams matter.", author: "Positive Affirmation" },
        { text: "I am allowed to grow at my own pace.", author: "Positive Affirmation" },
        { text: "I face challenges with courage.", author: "Positive Affirmation" },
        { text: "I attract opportunities through my actions.", author: "Positive Affirmation" },
        { text: "I am grateful for the person I am becoming.", author: "Positive Affirmation" },
        { text: "Today is another chance to begin again.", author: "Positive Affirmation" }
    ],

    biblical: [
        { text: "I can do all things through Christ which strengtheneth me.", author: "Philippians 4:13 (KJV)" },
        { text: "The Lord is my shepherd; I shall not want.", author: "Psalm 23:1 (KJV)" },
        { text: "Be still, and know that I am God.", author: "Psalm 46:10 (KJV)" },
        { text: "With God all things are possible.", author: "Matthew 19:26 (KJV)" },
        { text: "The Lord is my light and my salvation; whom shall I fear?", author: "Psalm 27:1 (KJV)" },
        { text: "Trust in the Lord with all thine heart.", author: "Proverbs 3:5 (KJV)" },
        { text: "The joy of the Lord is your strength.", author: "Nehemiah 8:10 (KJV)" },
        { text: "God is our refuge and strength, a very present help in trouble.", author: "Psalm 46:1 (KJV)" },
        { text: "For we walk by faith, not by sight.", author: "2 Corinthians 5:7 (KJV)" },
        { text: "Cast thy burden upon the Lord, and he shall sustain thee.", author: "Psalm 55:22 (KJV)" },
        { text: "The Lord is good, a strong hold in the day of trouble.", author: "Nahum 1:7 (KJV)" },
        { text: "Be strong and of a good courage; be not afraid.", author: "Joshua 1:9 (KJV)" },
        { text: "Let all your things be done with charity.", author: "1 Corinthians 16:14 (KJV)" },
        { text: "Love is patient, love is kind.", author: "1 Corinthians 13:4 (KJV)" },
        { text: "Ask, and it shall be given you; seek, and ye shall find.", author: "Matthew 7:7 (KJV)" },
        { text: "This is the day which the Lord hath made; we will rejoice and be glad in it.", author: "Psalm 118:24 (KJV)" },
        { text: "The Lord is nigh unto all them that call upon him.", author: "Psalm 145:18 (KJV)" },
        { text: "Commit thy works unto the Lord, and thy thoughts shall be established.", author: "Proverbs 16:3 (KJV)" },
        { text: "We love him, because he first loved us.", author: "1 John 4:19 (KJV)" },
        { text: "My grace is sufficient for thee: for my strength is made perfect in weakness.", author: "2 Corinthians 12:9 (KJV)" },
        { text: "Let not your heart be troubled, neither let it be afraid.", author: "John 14:27 (KJV)" },
        { text: "Wait on the Lord: be of good courage.", author: "Psalm 27:14 (KJV)" },
        { text: "The Lord shall fight for you, and ye shall hold your peace.", author: "Exodus 14:14 (KJV)" },
        { text: "In all thy ways acknowledge him, and he shall direct thy paths.", author: "Proverbs 3:6 (KJV)" },
        { text: "Give thanks unto the Lord; for he is good.", author: "Psalm 107:1 (KJV)" }
    ],

    motivation: [
        { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
        { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
        { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
        { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
        { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
        { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
        { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
        { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
        { text: "The only way out is through.", author: "Robert Frost" },
        { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
        { text: "Well done is better than well said.", author: "Benjamin Franklin" },
        { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
        { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
        { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
        { text: "You are never too old to set another goal or to dream a new dream.", author: "C. S. Lewis" },
        { text: "Quality is not an act, it is a habit.", author: "Will Durant" },
        { text: "The harder I work, the luckier I get.", author: "Samuel Goldwyn" },
        { text: "If you can dream it, you can do it.", author: "Walt Disney" },
        { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
        { text: "Perseverance is not a long race; it is many short races one after another.", author: "Walter Elliot" },
        { text: "Great works are performed not by strength but by perseverance.", author: "Samuel Johnson" },
        { text: "Never confuse a single defeat with a final defeat.", author: "F. Scott Fitzgerald" },
        { text: "Nothing will work unless you do.", author: "Maya Angelou" },
        { text: "You just can't beat the person who never gives up.", author: "Babe Ruth" },
        { text: "The best way to predict the future is to create it.", author: "Peter Drucker" }
    ],

    famous: [
        { text: "I have a dream.", author: "Martin Luther King Jr." },
        { text: "Stay hungry. Stay foolish.", author: "Steve Jobs" },
        { text: "Imagination is more important than knowledge.", author: "Albert Einstein" },
        { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
        { text: "To be, or not to be, that is the question.", author: "William Shakespeare" },
        { text: "Knowledge is power.", author: "Francis Bacon" },
        { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
        { text: "If you tell the truth, you don't have to remember anything.", author: "Mark Twain" },
        { text: "The unexamined life is not worth living.", author: "Socrates" },
        { text: "I think, therefore I am.", author: "René Descartes" },
        { text: "No one can make you feel inferior without your consent.", author: "Eleanor Roosevelt" },
        { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
        { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
        { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
        { text: "If opportunity doesn't knock, build a door.", author: "Milton Berle" },
        { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
        { text: "That which does not kill us makes us stronger.", author: "Friedrich Nietzsche" },
        { text: "Where there is love there is life.", author: "Mahatma Gandhi" },
        { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates" },
        { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
        { text: "I am not afraid of storms, for I am learning how to sail my ship.", author: "Louisa May Alcott" },
        { text: "You must be the change you wish to see in the world.", author: "Mahatma Gandhi" },
        { text: "Nothing is impossible, the word itself says 'I'm possible!'", author: "Audrey Hepburn" },
        { text: "We become what we think about.", author: "Earl Nightingale" },
        { text: "Life is either a daring adventure or nothing at all.", author: "Helen Keller" }
    ],

    life: [
        { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius" },
        { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
        { text: "Happiness depends upon ourselves.", author: "Aristotle" },
        { text: "Life is short, and it is up to you to make it sweet.", author: "Sarah Louise Delany" },
        { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
        { text: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.", author: "Buddha" },
        { text: "Wherever you go, go with all your heart.", author: "Confucius" },
        { text: "Life is a succession of lessons which must be lived to be understood.", author: "Ralph Waldo Emerson" },
        { text: "Turn your face toward the sun and the shadows fall behind you.", author: "Maori Proverb" },
        { text: "The good life is one inspired by love and guided by knowledge.", author: "Bertrand Russell" },
        { text: "A loving heart is the truest wisdom.", author: "Charles Dickens" },
        { text: "Be happy for this moment. This moment is your life.", author: "Omar Khayyam" },
        { text: "Life isn't about finding yourself. Life is about creating yourself.", author: "George Bernard Shaw" },
        { text: "Enjoy the little things in life, for one day you may look back and realize they were the big things.", author: "Robert Brault" },
        { text: "The greatest wealth is to live content with little.", author: "Plato" },
        { text: "A wise man learns more from his enemies than a fool from his friends.", author: "Baltasar Gracián" },
        { text: "It is not length of life, but depth of life.", author: "Ralph Waldo Emerson" },
        { text: "What we think, we become.", author: "Buddha" },
        { text: "The most wasted of days is one without laughter.", author: "E. E. Cummings" },
        { text: "Wherever life plants you, bloom with grace.", author: "French Proverb" },
        { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
        { text: "Life is made of ever so many partings welded together.", author: "Charles Dickens" },
        { text: "Be kind whenever possible. It is always possible.", author: "Dalai Lama" },
        { text: "The secret of life is to appreciate the pleasure of being terribly, terribly deceived.", author: "Oscar Wilde" },
        { text: "Life is a flower of which love is the honey.", author: "Victor Hugo" }
    ],

    success: [
        { text: "Success is not final; failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
        { text: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
        { text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill" },
        { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
        { text: "I never dreamed about success. I worked for it.", author: "Estée Lauder" },
        { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
        { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
        { text: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon" },
        { text: "Success is liking yourself, liking what you do, and liking how you do it.", author: "Maya Angelou" },
        { text: "The secret to success is to know something nobody else knows.", author: "Aristotle Onassis" },
        { text: "Success is not how high you have climbed, but how you make a positive difference to the world.", author: "Roy T. Bennett" },
        { text: "Try not to become a person of success, but rather try to become a person of value.", author: "Albert Einstein" },
        { text: "Success depends upon previous preparation, and without such preparation there is sure to be failure.", author: "Confucius" },
        { text: "The road to success and the road to failure are almost exactly the same.", author: "Colin R. Davis" },
        { text: "Success is getting what you want. Happiness is wanting what you get.", author: "W. P. Kinsella" },
        { text: "The starting point of all achievement is desire.", author: "Napoleon Hill" },
        { text: "Great achievement is usually born of great sacrifice.", author: "Napoleon Hill" },
        { text: "Success is a journey, not a destination.", author: "Ben Sweetland" },
        { text: "The successful warrior is the average man, with laser-like focus.", author: "Bruce Lee" },
        { text: "There are no secrets to success. It is the result of preparation, hard work, and learning from failure.", author: "Colin Powell" },
        { text: "Don't let what you cannot do interfere with what you can do.", author: "John Wooden" },
        { text: "Success is often achieved by those who don't know that failure is inevitable.", author: "Coco Chanel" },
        { text: "If you really look closely, most overnight successes took a long time.", author: "Steve Jobs" },
        { text: "The difference between ordinary and extraordinary is that little extra.", author: "Jimmy Johnson" }
    ]
};


// ============================================
// SELECT HTML ELEMENTS
// ============================================

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");

const dailyQuoteText = document.getElementById("daily-quote-text");
const dailyQuoteAuthor = document.getElementById("daily-quote-author");

const newQuoteButton = document.getElementById("new-quote-btn");
const copyQuoteButton = document.getElementById("copy-quote-btn");
const favoriteButton = document.getElementById("favorite-btn");

const categoryButtons = document.querySelectorAll(".category-card");
const favoritesList = document.getElementById("favorites-list");


// ============================================
// APPLICATION VARIABLES
// ============================================

let selectedCategory = "all";
let currentQuote = null;
let previousQuote = null;

let favorites = JSON.parse(localStorage.getItem("quoteSpaceFavorites")) || [];


// ============================================
// GET ALL QUOTES
// ============================================

function getAllQuotes() {
    return Object.values(quotes).flat();
}


// ============================================
// GET QUOTES FROM SELECTED CATEGORY
// ============================================

function getAvailableQuotes() {

    if (selectedCategory === "all") {
        return getAllQuotes();
    }

    return quotes[selectedCategory];
}


// ============================================
// DISPLAY A RANDOM QUOTE
// ============================================

function generateQuote() {

    const availableQuotes = getAvailableQuotes();

    let randomIndex;

    if (availableQuotes.length > 1) {

        do {
            randomIndex = Math.floor(Math.random() * availableQuotes.length);
        } while (availableQuotes[randomIndex] === previousQuote);
        
    } else {
        randomIndex = 0;
    }

    currentQuote = availableQuotes[randomIndex];
    previousQuote = currentQuote;

    quoteText.textContent = `"${currentQuote.text}"`;
    quoteAuthor.textContent = `— ${currentQuote.author}`;

    updateFavoriteButton();
}


// ============================================
// SELECT A CATEGORY
// ============================================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        previousQuote = null;

        generateQuote();

        document.querySelector(".random-section").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ============================================
// GENERATE NEW QUOTE BUTTON
// ============================================

newQuoteButton.addEventListener("click", () => {

    generateQuote();

});


// ============================================
// COPY QUOTE BUTTON
// ============================================

copyQuoteButton.addEventListener("click", async () => {

    if (!currentQuote) return;

    const textToCopy =
        `"${currentQuote.text}" — ${currentQuote.author}`;

    try {

        await navigator.clipboard.writeText(textToCopy);

        copyQuoteButton.textContent = "Copied! ✓";

        setTimeout(() => {
            copyQuoteButton.textContent = "📋 Copy Quote";
        }, 1500);

    } catch (error) {

        alert("Copying is unavailable. Please select and copy the quote manually.");

    }

});


// ============================================
// CHECK IF QUOTE IS A FAVOURITE
// ============================================

function isFavorite(quote) {

    return favorites.some(item =>
        item.text === quote.text && item.author === quote.author
    );

}


// ============================================
// UPDATE FAVOURITE BUTTON
// ============================================

function updateFavoriteButton() {

    if (!currentQuote) return;

    if (isFavorite(currentQuote)) {

        favoriteButton.textContent = "❤️ Remove from Favourites";

    } else {

        favoriteButton.textContent = "❤️ Add to Favourites";

    }

}


// ============================================
// ADD OR REMOVE FAVOURITE
// ============================================

favoriteButton.addEventListener("click", () => {

    if (!currentQuote) return;

    if (isFavorite(currentQuote)) {

        favorites = favorites.filter(item =>
            !(item.text === currentQuote.text &&
              item.author === currentQuote.author)
        );

    } else {

        favorites.push(currentQuote);

    }

    localStorage.setItem(
        "quoteSpaceFavorites",
        JSON.stringify(favorites)
    );

    displayFavorites();

    updateFavoriteButton();

});


// ============================================
// DISPLAY FAVOURITE QUOTES
// ============================================

function displayFavorites() {

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {

        favoritesList.innerHTML =
            "<p>Your saved quotes will appear here.</p>";

        return;

    }

    favorites.forEach((quote, index) => {

        const favoriteItem = document.createElement("div");

        favoriteItem.className = "favorite-item";

        const text = document.createElement("p");
        text.textContent = `"${quote.text}"`;

        const author = document.createElement("p");
        author.textContent = `— ${quote.author}`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove ❤️";

        removeButton.addEventListener("click", () => {

            favorites.splice(index, 1);

            localStorage.setItem(
                "quoteSpaceFavorites",
                JSON.stringify(favorites)
            );

            displayFavorites();
            updateFavoriteButton();

        });

        favoriteItem.appendChild(text);
        favoriteItem.appendChild(author);
        favoriteItem.appendChild(removeButton);

        favoritesList.appendChild(favoriteItem);

    });

}


// ============================================
// DAILY QUOTE
// ============================================

function displayDailyQuote() {

    const allQuotes = getAllQuotes();

    const today = new Date();

    const dateNumber =
        today.getFullYear() * 10000 +
        (today.getMonth() + 1) * 100 +
        today.getDate();

    const dailyIndex = dateNumber % allQuotes.length;

    const dailyQuote = allQuotes[dailyIndex];

    dailyQuoteText.textContent = `"${dailyQuote.text}"`;
    dailyQuoteAuthor.textContent = `— ${dailyQuote.author}`;

}


// ============================================
// START THE APPLICATION
// ============================================

displayDailyQuote();

displayFavorites();

generateQuote();
