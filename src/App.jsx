import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [A, setA] = useState(3);
  const [B, setB] = useState(2);

  useEffect(() => {
    console.log("A has changed:", A);
  }, [A]);

  useEffect(() => {
    console.log("B has changed:", B);
  }, [B]);

  return (
    <div>
      <h1>Value A: {A}</h1>

      <button
        onClick={() => {
          setA(A + 1);
        }}
      >
        click A
      </button>

      <h1>Value B: {B}</h1>

      <button
        onClick={() => {
          setB(B + 1);
        }}
      >
        click B
      </button>
    </div>
  );
};

export default App;
