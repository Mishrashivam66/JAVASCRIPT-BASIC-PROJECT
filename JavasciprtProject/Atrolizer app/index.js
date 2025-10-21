 const zodiac = [
    "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
    "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
  ];

//   based on date 
const compliments = {
    Aries: "You’re bold and unstoppable! 🔥",
    Taurus: "Your patience and loyalty make you shine 🌿",
    Gemini: "You’re curious and full of life 💫",
    Cancer: "Your kindness lights up hearts 🌙",
    Leo: "You’re confident, strong, and a natural leader 🦁",
    Virgo: "You’re wise and detail-oriented 🌼",
    Libra: "You bring peace and balance wherever you go ⚖️",
    Scorpio: "You’re powerful and deeply passionate 🦂",
    Sagittarius: "Your spirit is adventurous and free 🏹",
    Capricorn: "You’re hardworking and destined for greatness 🏔️",
    Aquarius: "Your ideas are futuristic and inspiring 🌌",
    Pisces: "You’re dreamy, kind, and deeply emotional 🌊"
  };

//   size 30 compliments
const victimCompliments = [
    " The stars favor your path — destiny is in your hands.",
    " Even the universe bends for hearts as pure as yours.",
    " You’ve been through storms, yet you still shine brighter than ever.",
    " Pain shaped you, but courage defines you.",
    " Every setback was a setup for your cosmic comeback.",
    " You carry galaxies in your eyes — never forget your worth.",
    " The universe sees your struggle and whispers, “Keep going.”",
    " You’re not broken; you’re beautifully rebuilding.",
    " The stars cried with you once — now they celebrate your rise.",
    " You were never defeated, only redirected.",
    " Even darkness bows to your inner light.",
    " You are proof that hope can survive any orbit.",
    " Your pain became poetry; your story became strength.",
    " You are rare — a constellation of resilience and grace.",
    " You’ve drowned in emotion and still learned how to swim.",
    " The universe forged you in fire so you could burn brighter.",
    " Every scar you carry glows under starlight.",
    "You don’t just survive — you redefine survival.",
    "you re cosmic proof that love and pain can coexist beautifully.",
    " Even shattered stars create new galaxies.",
    " The moon envies your phases — each one stronger than before.",
    " You turned your wounds into wings.",
    " You are the calm after every cosmic storm.",
    " You’re made of stardust, not sorrow.",
    "Your softness is your superpower.",
    " The universe owes you peace after everything you’ve faced.",
    "you rise again, each time, like the sun.",
    " Destiny didn’t break you — it built you.",
    " The stars look up to your strength.",
    " You are the universe’s most beautiful recovery story."
  ];
// size 30 recommendations
const recommendations = [
  " Start your day with gratitude — the universe multiplies thankful hearts.",
  " Take a deep breath, you’re exactly where you need to be.",
  " Trust your timing; even stars take years to align.",
  " Spend a few minutes today doing what truly makes you happy.",
  " Drink water, smile more, and forgive faster — your aura deserves peace.",
  " Write your thoughts tonight; the moon loves honest hearts.",
  " Take that risk — your stars support bold moves today.",
  " Talk less about problems, more about dreams.",
  " Stay consistent; the universe rewards persistence.",
  " Walk in sunlight, not in shadows of yesterday.",
  " Disconnect from chaos — your soul needs silence sometimes.",
  " Spend time in nature today; let your energy reset.",
  " Believe in your worth — you’re rarer than any gem.",
  " Compliment someone today — kindness circles back to you.",
  " Your energy attracts your reality — keep it pure.",
  " Don’t chase, attract — what’s meant for you will flow naturally.",
  " Keep learning; wisdom aligns your stars perfectly.",
  " Let go of control — the universe already has a plan.",
  " Move with purpose, not pressure.",
  " Rest is also productivity — recharge your cosmic battery.",
  " Your feelings are valid; express them, don’t suppress them.",
  " Every day is a chance to rewrite your destiny.",
  " Celebrate small wins — they’re part of big miracles.",
  " Don’t fear change; it’s how stars evolve too.",
  " Speak kindly to yourself — your mind listens first.",
  " You deserve peace more than perfection.",
  " Sleep early tonight — tomorrow has blessings waiting.",
  " Smile at strangers; it’s universal good energy.",
  " Stay patient — divine things take divine timing.",
  " You are growing in silence; soon the world will see your shine."
];
//  size 30 predictions
const predictions = [
  " A new opportunity is about to brighten your path.",
  " Someone special will think of you today.",
  " Luck will follow you if you trust your instincts.",
  " Financial stability is closer than you think.",
  " Your hard work will soon pay off — stay patient.",
  " A surprising message will bring joy today.",
  " Peace will come once you let go of old worries.",
  " You will take a bold step that changes everything.",
  " Expect a positive turn in your relationships.",
  " Your energy will attract like-minded souls.",
  " The universe is aligning your dreams with reality.",
  " Someone will appreciate your kindness deeply.",
  " A hidden talent will soon be recognized.",
  " Travel plans or adventures will bring new insights.",
  " You will find clarity in something that once confused you.",
  " A small act of courage will open big doors.",
  " Trust divine timing — everything is unfolding perfectly.",
  " You will meet someone who changes your perspective.",
  " A creative idea will strike — act on it quickly.",
  " An old wish is getting closer to fulfillment.",
  " Healing energy surrounds you — embrace calmness.",
  " You’ll receive unexpected support from someone close.",
  " Love energy around you is getting stronger.",
  " A change in routine will bring fresh happiness.",
  " Your confidence will inspire others today.",
  " Let go of doubt — your stars favor bravery.",
  " Someone from your past might reconnect soon.",
  " Good news related to career or education is near.",
  " Your inner peace will attract outer success.",
  " A lucky coincidence will make you smile soon."
];
    
const form = document.getElementById('astroForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const dobValue = document.getElementById('dob').value; 
  const dob = new Date(dobValue);
  const day = dob.getDate();
  const month = dob.getMonth() + 1;
  const year = dob.getFullYear();

 
  const userZodiac = zodiac[month - 1];

  
  const userCompliment = compliments[userZodiac] || "You have a unique cosmic energy ✨";
  const randomVictim = victimCompliments[year % victimCompliments.length];
  const randomRecommendation = recommendations[(day * month) % recommendations.length];
  const randomPrediction = predictions[(name.length * day) % predictions.length];

  const text = `Hi ${name}, your zodiac sign is ${userZodiac}. Your compliment for the day: ${userCompliment}. A special message for you: ${randomVictim}. Recommendation for you: ${randomRecommendation}. Prediction for you: ${randomPrediction}. Have a great day ahead!`;

  document.getElementById('result').textContent = text;
});




