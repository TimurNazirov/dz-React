import { useRef, useState } from "react";
import Button from "../Button/Button";
import Heading from "../Heading/Heading";
import Input from "../Input/Input";
import styles from "./LoginForm.module.css";

function LoginForm({ onLogin }) {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      inputRef.current.focus();
      return;
    }
    onLogin(name.trim());
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className={styles["login-form"]}>
      <Heading>Вход</Heading>
      <Input
        ref={inputRef}
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
        className={styles["login-input"]}
        placeholder="Ваше имя"
      ></Input>
      <Button type="submit">Войти в профиль</Button>
    </form>
  );
}

export default LoginForm;
