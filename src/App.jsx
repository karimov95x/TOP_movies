import MainDashboard from './components/MainDashboard';

function App() {
const topMovies = [
    { id: 1, title: "Тёмный рыцарь", year: 2008, rating: 9.0 },
    { id: 2, title: "Начало", year: 2010, rating: 8.8 },
    { id: 3, title: "Интерстеллар", year: 2014, rating: 8.6 },
    { id: 4, title: "Властелин колец: Возвращение короля", year: 2003, rating: 9.0 },
    { id: 5, title: "Гладиатор", year: 2000, rating: 8.5 },
    { id: 6, title: "Джокер", year: 2019, rating: 8.4 },
    { id: 7, title: "Безумный Макс: Дорога ярости", year: 2015, rating: 8.1 },
    { id: 8, title: "Одержимость", year: 2014, rating: 8.5 },
    { id: 9, title: "Паразиты", year: 2019, rating: 8.6 },
    { id: 10, title: "Джанго освобождённый", year: 2012, rating: 8.4 }
  ];

  return (
    <div>
      <MainDashboard movies={topMovies} />
    </div>
  );
}

export default App;