import styles from "./Layout.module.css";
import cn from "classnames";

function Layout({ children }) {
  return (
    <div className={styles["layout"]}>
      <header className={styles["header"]}>
        <a href="#">
          <img
            src="/Vector.svg"
            alt="Закладка"
            className={styles["bookmark"]}
          />
        </a>
        <nav className={styles["navigation"]}>
          <ul className={styles["nav-list"]}>
            <li>
              <a
                href="#"
                className={cn(styles["search-movie"], styles["nav-link"])}
              >
                Поиск фильмов
              </a>
            </li>

            <li>
              <a href="#" className={styles["nav-link"]}>
                Мои фильмы{" "}
              </a>
            </li>
            <li>
              <button className={cn(styles["login"], styles["nav-link"])}>
                Войти
                <img src="/Login.svg" alt="" />
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <main className={styles["main"]}>{children}</main>
    </div>
  );
}

export default Layout;
