const form = document.querySelector('form');
const allTask = document.getElementById('allTask'); 
const input = document.getElementById('task'); 

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const Text = input.value.trim();
    if(Text === '') return; 

    const parent = document.createElement('div');
    parent.style.marginTop = '20px';
    parent.style.display = 'flex';
    
    

    const task = document.createElement('span');
    task.textContent = Text;

    const doneButton = document.createElement('button');
    doneButton.textContent = 'Done';
    doneButton.style.width = "60px";

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.style.width = "60px";

    parent.append(task, doneButton, deleteBtn);
    allTask.append(parent);

    deleteBtn.addEventListener('click', () => {
        parent.remove();
    });

    doneButton.addEventListener('click', () => {
        task.style.textDecoration = 'line-through';
        task.style.color = 'gray';
    });

    form.reset();
});
