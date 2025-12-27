// Описуємо структуру даних, яку повертає сервер
export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// Тип для станів завантаження
export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';