import Heading from "./components/Heading/Heading";
import Paragraph from "./components/Paragraph/Paragraph";
import Button from "./components/Button/Button";
import Layout from "./components/Layout/Layout";
import Input from "./components/Input/Input";
import MovieList from "./components/MovieList/MovieList";
import { useEffect, useState } from "react";
import styles from "./App.module.css";
import LoginForm from "./components/LoginForm/LoginForm";

const INITIAL_MOVIE = [
  {
    id: 1,
    title: "Black Widow",
    poster: "/posters/BlackWidow.svg",
    rating: 324,
    isFavorite: false,
  },

  {
    id: 2,
    title: "Shang Chi",
    poster: "/posters/ShangChi.svg",
    rating: 124,
    isFavorite: false,
  },
  {
    id: 3,
    title: "Loki",
    poster: "/posters/Loki.svg",
    rating: 235,
    isFavorite: false,
  },
  {
    id: 4,
    title: "How I Met Your Mother",
    poster: "/posters/HowIMetYourMother.svg",
    rating: 123,
    isFavorite: false,
  },
  {
    id: 5,
    title: "Money Heist",
    poster: "/posters/MoneyHeist.svg",
    rating: 8125,
    isFavorite: true,
  },
  {
    id: 6,
    title: "Friends",
    poster: "/posters/Friends.svg",
    rating: 123,
    isFavorite: false,
  },
  {
    id: 7,
    title: "The Big Bang Theory",
    poster: "/posters/TheBigBangTheory.svg",
    rating: 12,
    isFavorite: false,
  },
  {
    id: 8,
    title: "Two And a Half Men",
    poster: "/posters/TwoAndAHalfMen.svg",
    rating: 456,
    isFavorite: false,
  },
];

function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIE);

  const [value, setValue] = useState("");
  const formData = (e) => {
    e.preventDefault();
    console.log(value);
    setValue("");
  };

  const [profiles, setProfiles] = useState(() => {
    try {
      const rawData = localStorage.getItem("profiles");
      const data = JSON.parse(rawData);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("profiles", JSON.stringify(profiles));
  }, [profiles]);

  const currentUser = profiles.find((p) => p.isLogined);

  const handleLogout = () => {
    setProfiles((prev) => {
      return prev.map((profile) => ({ ...profile, isLogined: false }));
    });
  };

  const handleLogin = (name) => {
    setProfiles((prev) => {
      const isExists = prev.some((p) => p.name === name);
      if (isExists) {
        return prev.map((p) => ({ ...p, isLogined: p.name === name }));
      } else {
        return [
          ...prev.map((p) => ({ ...p, isLogined: false })),
          { name, isLogined: true },
        ];
      }
    });
  };

  return (
    <Layout user={currentUser} onLogout={handleLogout}>
      <div className={styles["container"]}>
        <Heading>Поиск</Heading>
        <Paragraph>
          Введите название фильма, сериала или мультфильма для поиска и
          добавления в избранное.
        </Paragraph>
        <form className={styles["search-form"]} onSubmit={formData}>
          <Input
            placeholder="Введите название"
            icon={"/icon-search.svg"}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
            className={styles["search-input"]}
          ></Input>
          <Button>Искать</Button>
        </form>
        <MovieList movies={movies} />
        <LoginForm onLogin={handleLogin}></LoginForm>
      </div>
    </Layout>
  );
}

export default App;
