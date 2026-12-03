import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Spin } from 'antd'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Header } from './components'
import PostsPage from './pages/PostsPage/PostsPage'
import AboutPage from './pages/AboutPage/AboutPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import styles from './App.module.css'

// ⭐ lazy() — страницы загружаются по требованию
const PostPage = lazy(() => import('./pages/PostPage/PostPage'))
const PostForm = lazy(() => import('./pages/PostForm/PostForm'))

function App() {
  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>
        <Suspense
          fallback={
            <div className={styles.center}>
              <Spin size="large" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<PostsPage />} />
            <Route path="/posts/new" element={<PostForm />} />
            <Route path="/posts/:id" element={<PostPage />} />
            <Route path="/posts/:id/edit" element={<PostForm />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  )
}

export default App