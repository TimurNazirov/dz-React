import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <a href="#">
          <img src="/Vector.svg" alt="Закладка" className="bookmark" />
        </a>
        <nav className="navigation">
          <ul className="nav-list">
            <li>
              <a href="#" className="search-movie nav-link">
                Поиск фильмов
              </a>
            </li>

            <li>
              <a href="#" className="nav-link">
                Мои фильмы{" "}
              </a>
            </li>
            <li>
              <button className="login nav-link">
                Войти
                <img src="/Login.svg" alt="" />
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <main className="main">{children}</main>
    </div>
  );
}

export default Layout;
