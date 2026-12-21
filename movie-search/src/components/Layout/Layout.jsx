import styles from "./Layout.module.css";
import cn from "classnames";

function Layout({ children, user, onLogout }) {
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

            {user && (
              <li>
                <a href="#" className={styles["nav-link"]}>
                  {user.name}
                  <img src="/user.svg" alt="" />
                </a>
              </li>
            )}

            <li>
              {user ? (
                <button
                  type="button"
                  onClick={onLogout}
                  className={cn(styles["login"], styles["nav-link"])}
                >
                  Выйти
                </button>
              ) : (
                <button className={cn(styles["login"], styles["nav-link"])}>
                  Войти
                  <img src="/Login.svg" alt="" />
                </button>
              )}
            </li>
          </ul>
        </nav>
      </header>
      <main className={styles["main"]}>{children}</main>
    </div>
  );
}

export default Layout;
