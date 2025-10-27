const form = document.getElementById('task-form');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const tasksList = document.getElementById('tasks-list');
const titleError = document.getElementById('title-error');

function createTaskCard(title, description){
  const card = document.createElement('article');
  card.className = 'task-card';
  card.setAttribute('role', 'article');

  const h3 = document.createElement('h3');
  h3.textContent = title;
  card.appendChild(h3);

  if(description && description.trim() !== ''){
    const p = document.createElement('p');
    p.textContent = description;
    card.appendChild(p);
  }

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'delete-btn';
  delBtn.textContent = 'Удалить';
  delBtn.addEventListener('click', () => {
    card.remove();
  });

  actions.appendChild(delBtn);
  card.appendChild(actions);

  return card;
}

function clearErrors(){
  titleError.textContent = '';
  titleInput.classList.remove('invalid');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if(!title){
    titleError.textContent = 'Пожалуйста, введите название задачи.';
    titleInput.classList.add('invalid');
    titleInput.focus();
    return;
  }

  const card = createTaskCard(title, description);
  tasksList.prepend(card);

  form.reset();
  titleInput.focus();
});

titleInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' && !e.shiftKey){
    e.preventDefault();
    form.requestSubmit();
  }
});
