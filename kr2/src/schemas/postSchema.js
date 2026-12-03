import * as yup from 'yup'

export const postSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required('Заголовок обязателен')
    .min(3, 'Минимум 3 символа')
    .max(100, 'Не больше 100 символов'),

  author: yup
    .string()
    .trim()
    .required('Автор обязателен')
    .min(2, 'Минимум 2 символа')
    .max(50, 'Не больше 50 символов'),

  genre: yup
    .string()
    .required('Выберите жанр')
    .oneOf(['tech', 'life', 'other'], 'Неверный жанр'),

  content: yup
    .string()
    .trim()
    .required('Текст обязателен')
    .min(20, 'Минимум 20 символов'),
})