import { fetchPosts } from './postsApi.js';
import { Post, RequestStatus } from './types.js';

// Отримуємо елементи DOM
const postsContainer = document.getElementById('posts-container') as HTMLDivElement;
const statusMessage = document.getElementById('status-message') as HTMLParagraphElement;
const loadBtn = document.getElementById('load-btn') as HTMLButtonElement;

// Змінна для зберігання поточного стану
let currentStatus: RequestStatus = 'idle';

// Функція для відображення стану інтерфейсу
function renderUI(posts: Post[] = [], errorMessage: string = '') {
    // Очищаємо контейнер
    postsContainer.innerHTML = '';
    statusMessage.className = ''; // Скидаємо класи

    switch (currentStatus) {
        case 'idle':
            statusMessage.textContent = 'Натисніть кнопку, щоб завантажити пости.';
            break;
        
        case 'loading':
            statusMessage.textContent = 'Завантаження постів... ⏳';
            statusMessage.classList.add('loading');
            loadBtn.disabled = true;
            break;

        case 'success':
            statusMessage.textContent = `Успішно завантажено ${posts.length} постів! ✅`;
            statusMessage.classList.add('success');
            loadBtn.disabled = false;

            // Рендеримо кожен пост
            posts.forEach(post => {
                const article = document.createElement('article');
                article.className = 'post-card';
                
                const h3 = document.createElement('h3');
                h3.textContent = post.title; // Заголовок поста

                const p = document.createElement('p');
                p.textContent = post.body; // Текст поста

                article.appendChild(h3);
                article.appendChild(p);
                postsContainer.appendChild(article);
            });
            break;

        case 'error':
            statusMessage.textContent = `Помилка: ${errorMessage} ❌. Спробуйте пізніше.`;
            statusMessage.classList.add('error');
            loadBtn.disabled = false;
            break;
    }
}

// Головна функція завантаження
async function loadData() {
    currentStatus = 'loading';
    renderUI();

    try {
        const posts = await fetchPosts(5); // Завантажуємо 5 постів
        currentStatus = 'success';
        renderUI(posts);
    } catch (error) {
        currentStatus = 'error';
        renderUI([], (error as Error).message);
    }
}

// Обробник події на кнопку
loadBtn.addEventListener('click', loadData);

// Початковий рендер
renderUI();