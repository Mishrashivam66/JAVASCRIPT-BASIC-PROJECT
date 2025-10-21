const form = document.getElementById('loveForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const Boy = document.getElementById("Boy");
  const Girl = document.getElementById("Girls");

  const l1 = Boy.value.length;
  const l2 = Girl.value.length;

  const result = Math.pow(l1 + l2, 3) % 101;

  const resultElement = document.getElementById("result");
  resultElement.textContent = `Result: ${Boy.value} ❤️ ${Girl.value} = ${result}%`;

  // Optional: little animation effect
  resultElement.style.transform = "scale(1.2)";
  setTimeout(() => resultElement.style.transform = "scale(1)", 500);

  form.reset();
});
