import styles from './MainDashboard.module.css';

function MainDashboard({ movies }) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Топ 10 фильмов XXI века</h2>

      <ul className={styles.list}>
        {movies.map((movie) => (
          <li key={movie.id} className={styles.item}>
            <strong>{movie.title}</strong> — {movie.year} <br />
            <small>Рейтинг: {movie.rating}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MainDashboard;