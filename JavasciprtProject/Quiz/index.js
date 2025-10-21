const form = document.querySelector('form');

const answer = {
    q1: "England",
    q2: "Rahul Dravid",
    q3: "Muttiah Muralitharan",
    q4: "AB de Villiers",
    q5: "Australia"
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let finalscore = 0; 
    const data = new FormData(form);

    for (let [name, value] of data.entries()) { 
        if (answer[name] === value) {
            finalscore++;
        }
    }

    document.getElementById("result").textContent = `Your Score is ${finalscore} / 5`;
    form.reset();
});
