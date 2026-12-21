import styles from "./Button.module.css";

function Button({ children, ref }) {
  return (
    <button className={styles["button-search"]} ref={ref}>
      {children}
    </button>
  );
}

export default Button;
