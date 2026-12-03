import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Spin } from 'antd'
import { toast } from 'react-toastify'
import { getPost, deletePost } from '../../api/posts'
import styles from './PostPage.module.css'

const GENRE_LABEL = {
  tech: '💻 Технологии',
  life: '🌿 Жизнь',
  other: '📦 Другое',
}

function PostPage() {
  const { id } = useParams()             // ⭐ useParams
  const navigate = useNavigate()         // ⭐ useNavigate
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPost(id)
        setPost(data)
      } catch (err) {
        toast.error('Пост не найден')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, navigate])

  const handleDelete = async () => {
    if (!window.confirm('Удалить этот пост?')) return
    try {
      await deletePost(id)
      toast.success('Пост удалён')
      navigate('/')
    } catch (err) {
      toast.error('Не удалось удалить пост')
    }
  }

  if (loading) {
    return (
      <div className={styles.center}>
        <Spin size="large" />
      </div>
    )
  }

  if (!post) return null

  return (
    <article className={styles.article}>
      <h1 className={styles.title}>{post.title}</h1>

      <div className={styles.meta}>
        <span>👤 {post.author}</span>
        <span className={styles.genre}>
          {GENRE_LABEL[post.genre] || post.genre}
        </span>
      </div>

      <div className={styles.content}>{post.content}</div>

      <div className={styles.actions}>
        {/* ⭐ navigate(-1) — на предыдущую страницу */}
        <button className={styles.btn} onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <button
          className={styles.btnEdit}
          onClick={() => navigate(`/posts/${id}/edit`)}
        >
          ✏️ Редактировать
        </button>
        <button className={styles.btnDelete} onClick={handleDelete}>
          🗑 Удалить
        </button>
      </div>
    </article>
  )
}

export default PostPage