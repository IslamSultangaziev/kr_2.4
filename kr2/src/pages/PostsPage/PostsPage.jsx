import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Spin } from 'antd'
import { toast } from 'react-toastify'
import { PostCard } from '../../components'
import { getPosts } from '../../api/posts'
import styles from './PostsPage.module.css'

function PostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  // ⭐ useSearchParams — строка поиска хранится в URL
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPosts()
        setPosts(data)
      } catch (err) {
        toast.error('Не удалось загрузить посты')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleSearch = (e) => {
    const value = e.target.value
    // replace: true — не засоряем историю каждым символом
    if (value) {
      setSearchParams({ search: value }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }

  // Клиентская фильтрация по названию и автору
  const filtered = posts.filter((p) => {
    const q = search.toLowerCase()
    return (
      p.title.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q)
    )
  })

  if (loading) {
    return (
      <div className={styles.center}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div>
      <h1 className={styles.title}>Посты</h1>

      <input
        type="text"
        className={styles.search}
        placeholder="🔍 Поиск по названию или автору..."
        value={search}
        onChange={handleSearch}
      />

      {filtered.length === 0 ? (
        <p className={styles.empty}>
          {search ? 'Ничего не найдено' : 'Постов пока нет'}
        </p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}

export default PostsPage