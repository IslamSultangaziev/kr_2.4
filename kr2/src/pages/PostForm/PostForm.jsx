import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Spin } from 'antd'
import { toast } from 'react-toastify'
import { postSchema } from '../../schemas/postSchema'
import { getPost, createPost, updatePost } from '../../api/posts'
import styles from './PostForm.module.css'

function PostForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [loading, setLoading] = useState(isEdit)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(postSchema),
    defaultValues: { title: '', author: '', genre: 'tech', content: '' },
  })

  // При редактировании — подгружаем данные и заполняем форму
  useEffect(() => {
    if (!isEdit) return
    const load = async () => {
      try {
        const data = await getPost(id)
        reset({
          title: data.title,
          author: data.author,
          genre: data.genre,
          content: data.content,
        })
      } catch (err) {
        toast.error('Пост не найден')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, isEdit, navigate, reset])

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await updatePost(id, { ...data, id: Number(id) })
      } else {
        await createPost(data)
      }
      toast.success('Пост сохранён')
      navigate('/')
    } catch (err) {
      toast.error('Не удалось сохранить')
    }
  }

  if (loading) {
    return (
      <div className={styles.center}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <h1 className={styles.title}>
        {isEdit ? '✏️ Редактировать пост' : '➕ Новый пост'}
      </h1>

      <div className={styles.field}>
        <label className={styles.label}>Заголовок</label>
        <input
          type="text"
          className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
          placeholder="Введите заголовок (3–100 символов)"
          {...register('title')}
        />
        {errors.title && (
          <span className={styles.error}>{errors.title.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Автор</label>
        <input
          type="text"
          className={`${styles.input} ${errors.author ? styles.inputError : ''}`}
          placeholder="Имя автора (2–50 символов)"
          {...register('author')}
        />
        {errors.author && (
          <span className={styles.error}>{errors.author.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Жанр</label>
        <select
          className={`${styles.select} ${errors.genre ? styles.inputError : ''}`}
          {...register('genre')}
        >
          <option value="tech">💻 Технологии</option>
          <option value="life">🌿 Жизнь</option>
          <option value="other">📦 Другое</option>
        </select>
        {errors.genre && (
          <span className={styles.error}>{errors.genre.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Текст поста</label>
        <textarea
          className={`${styles.textarea} ${errors.content ? styles.inputError : ''}`}
          placeholder="Текст поста (минимум 20 символов)"
          {...register('content')}
        />
        {errors.content && (
          <span className={styles.error}>{errors.content.message}</span>
        )}
      </div>

      <button
        type="submit"
        className={styles.submit}
        disabled={isSubmitting}
      >
        {isSubmitting ? '⏳ Сохранение…' : '💾 Сохранить'}
      </button>
    </form>
  )
}

export default PostForm