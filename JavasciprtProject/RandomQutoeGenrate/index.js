const quotes = [
  "Hard work never goes waste.",
  "Patience is the key to success.",
  "Kindness costs nothing.",
  "Time and tide wait for none.",
  "Practice makes a man perfect.",
  "Knowledge is power.",
  "A friend in need is a friend indeed.",
  "Failure is the stepping stone to success.",
  "Actions speak louder than words.",
  "Health is wealth.",
  "Where there is a will, there is a way.",
  "Honesty always wins in the end.",
  "Unity is strength.",
  "Never judge a book by its cover.",
  "Forgiveness is a sign of strength.",
  "The early bird catches the worm.",
  "Charity begins at home.",
  "Better late than never.",
  "Silence is the best answer to anger.",
  "Self-help is the best help.",
  "A stitch in time saves nine.",
  "Don't count your chickens before they hatch.",
  "Slow and steady wins the race.",
  "Cleanliness is next to godliness.",
  "The pen is mightier than the sword.",
  "Every cloud has a silver lining.",
  "Look before you leap.",
  "Great minds think alike.",
  "Money can't buy happiness.",
  "Good deeds never go unrewarded."
];

const button = document.querySelector("button");
const quote = document.querySelector("h1");
button.addEventListener("click",()=>{
    const index =Math.floor(Math.random()*30);
    quote.textContent=quotes[index];


})