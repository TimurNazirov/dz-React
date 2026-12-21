import styles from "./Input.module.css";
import cn from "classnames";

function Input({ icon, className, ref, ...props }) {
  return (
    <div className={cn(styles["input-wrapper"], className)}>
      {icon && <img src={icon} alt="" className={styles["icon-search"]} />}
      <input className={styles["input"]} ref={ref} {...props} />
    </div>
  );
}

export default Input;
