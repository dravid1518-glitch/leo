const quotes = [
    "The only way to do great work is to love what you do. ~ Steve Jobs",
    "Success is not the key to happiness. Happiness is the key to success. If you love what you are doing, you will be successful. ~ Albert Schweitzer",
    "Don't watch the clock; do what it does. Keep going. ~ Sam Levenson",
    "The future belongs to those who believe in the beauty of their dreams. ~ Eleanor Roosevelt",
    "The best way to predict the future is to create it. ~ Peter Drucker"
]
function generate() {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerHTML = quotes[randomIndex];
    document.getElementById("author").innerHTML = quotes[randomIndex].split(" ~ ")[1];
} 
