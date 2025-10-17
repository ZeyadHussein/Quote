const quotes = [
  {
    text: "It's not what happens to you, but how you react to it that matters.",
    author: "― Epictetus",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "― Steve Jobs",
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "― Albert Einstein",
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "― Winston Churchill",
  },
  {
    text: "Happiness depends upon ourselves.",
    author: "― Aristotle",
  },
  {
    text: "Be yourself; everyone else is already taken.",
    author: "― Oscar Wilde",
  },
  {
    text: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
    author: "― Marilyn Monroe",
  },
  {
    text: "So many books, so little time.",
    author: "― Frank Zappa",
  },
  {
    text: "A room without books is like a body without a soul.",
    author: "― Marcus Tullius Cicero",
  },
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];
  document.getElementById("quote").textContent = `"${quote.text}"`;
  document.getElementById("author").textContent = quote.author;
}
