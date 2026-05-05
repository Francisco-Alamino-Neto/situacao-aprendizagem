import { useState } from "react";

export default function Carousel() {
  const items = ["Projeto 1", "Projeto 2", "Projeto 3"];
  const [index, setIndex] = useState(0);

  function next() {
    setIndex((index + 1) % items.length);
  }

  function prev() {
    setIndex((index - 1 + items.length) % items.length);
  }

  return (
    <div style={{ textAlign: "center", margin: "40px" }}>
      <button onClick={prev}>◀</button>
      <span style={{ margin: "0 20px" }}>{items[index]}</span>
      <button onClick={next}>▶</button>
    </div>
  );
}