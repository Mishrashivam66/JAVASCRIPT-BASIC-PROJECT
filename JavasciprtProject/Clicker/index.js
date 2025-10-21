const body = document.querySelector('body');

body.addEventListener('click', (e) => {
   const circleElement =  document.createElement('div');
   circleElement.classList.add('circle');
   circleElement.textContent = 'hi';

   const color = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
   circleElement.style.backgroundColor = color[Math.floor(Math.random() * 6)];
   circleElement.style.top = `${e.clientY-25 }px`;
   circleElement.style.left = `${e.clientX -25}px`;

   body.appendChild(circleElement);
    setTimeout(() => {
        circleElement.remove();
    }, 5000);
    
});