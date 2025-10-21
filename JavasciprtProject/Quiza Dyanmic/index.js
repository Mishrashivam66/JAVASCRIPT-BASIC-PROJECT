const allQuestions = [
    { q: "Who won the ICC Cricket World Cup 2019?", options: ["Australia","England","India","New Zealand"], answer:"England" },
    { q: "Who is known as 'The Wall' in cricket?", options: ["Rahul Dravid","Sachin Tendulkar","Brian Lara","Ricky Ponting"], answer:"Rahul Dravid" },
    { q: "Fastest century in ODI?", options:["AB de Villiers","Corey Anderson","Shahid Afridi","Virat Kohli"], answer:"AB de Villiers" },
    { q: "Which country has won the most Cricket World Cups?", options:["Australia","India","West Indies","England"], answer:"Australia" },
    { q: "Who holds the record for highest individual score in Test cricket?", options:["Brian Lara","Don Bradman","Chris Gayle","Virender Sehwag"], answer:"Brian Lara" },
    { q: "Which bowler has taken the most wickets in ODIs?", options:["Muttiah Muralitharan","Wasim Akram","Glenn McGrath","Chaminda Vaas"], answer:"Muttiah Muralitharan" },
];


function getRandomQuestions(total, numQuestions) {
    const shuffled = [...total].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numQuestions);
}

const quizDiv = document.getElementById('quiz');
const submitBtn = document.getElementById('submit');
const resultDiv = document.getElementById('result');

const numQuestions = 10; 
const quizQuestions = getRandomQuestions(allQuestions, numQuestions);

// generate quiz
quizDiv.textContent = '';

quizQuestions.forEach((q, index) => {
    const div = document.createElement('div');
    div.classList.add('question');

    const p = document.createElement('p');
    p.innerHTML = `${index + 1}. ${q.q}`;
    div.append(p);

    q.options.forEach(option => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="radio" name="q${index}" value="${option}"> ${option}`;
        div.appendChild(label);
    });

    quizDiv.append(div);
});

//  submissio
submitBtn.addEventListener('click', () => {
    let score = 0;

    quizQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if(selected && selected.value === q.answer){
            score++;
        }
    });

    resultDiv.textContent = `Your score is ${score} / ${numQuestions}`;
});
