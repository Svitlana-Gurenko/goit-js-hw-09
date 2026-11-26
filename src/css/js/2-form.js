const formState = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');
const STORAGE_KEY = 'feedback-form-state';

// 1. Завантаження даних із localStorage
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  const parsedData = JSON.parse(savedData);

  formState.email = parsedData.email;
  formState.message = parsedData.message;

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

// 2. Відстеження змін у формі
form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (name === 'email' || name === 'message') {
    formState[name] = value;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
  }
});

// 3. Відправлення форми
form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email.trim() || !formState.message.trim()) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  // Очищення localStorage
  localStorage.removeItem(STORAGE_KEY);

  // Очищення об'єкта
  formState.email = '';
  formState.message = '';

  // Очищення полів форми
  form.reset();
});
