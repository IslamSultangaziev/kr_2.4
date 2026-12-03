import styles from './AboutPage.module.css'

function AboutPage() {
  return (
    <article className={styles.article}>
      <h1 className={styles.title}>О блоге</h1>
      <p className={styles.text}>
        Добро пожаловать в «Мой блог» — небольшое SPA-приложение, сделанное
        на React Router v6 с json-server в качестве backend.
      </p>
      <p className={styles.text}>
        Здесь можно читать посты, искать их по названию и автору, а также
        добавлять, редактировать и удалять записи.
      </p>
      <p className={styles.text}>
        Стек: React, React Router, axios, react-hook-form + yup,
        react-toastify, Ant Design, json-server.
      </p>
    </article>
  )
}

export default AboutPage