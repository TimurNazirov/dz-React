import Heading from "./components/Heading/Heading";
import Paragraph from "./components/Paragraph/Paragraph";
import Button from "./components/Button/Button";
import Layout from "./components/Layout/Layout";
import Input from "./components/Input/Input";
import { useState } from "react";

function App() {
  const [value, setValue] = useState("");
  const formData = (e) => {
    e.preventDefault();
    console.log(value);
    setValue("");
  };

  return (
    <Layout>
      <div className="container">
        <Heading>Поиск</Heading>
        <Paragraph>
          Введите название фильма, сериала или мультфильма для поиска и
          добавления в избранное.
        </Paragraph>
        <form className="search-form" onSubmit={formData}>
          <Input
            placeholder="Введите название"
            icon={"/icon-search.svg"}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
          ></Input>
          <Button>Искать</Button>
        </form>
      </div>
    </Layout>
  );
}

export default App;
