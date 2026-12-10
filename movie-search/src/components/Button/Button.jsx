import styles from "./Button.module.css";

function Button({ children }) {
  return <button className={styles["button-search"]}>{children}</button>;
}

export default Button;
