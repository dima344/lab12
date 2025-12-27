import { Post } from './types.js';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Асинхронна функція для отримання постів
export async function fetchPosts(limit: number = 5): Promise<Post[]> {
    // Штучна затримка, щоб побачити напис "Завантаження..." (можна прибрати)
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP помилка! Статус: ${response.status}`);
        }

        const data: Post[] = await response.json();
        
        // Повертаємо лише перші 'limit' постів
        return data.slice(0, limit);
        
    } catch (error) {
        console.error("Помилка при завантаженні:", error);
        throw error; // Прокидаємо помилку далі
    }
}