// App.jsx
import React, { useState } from "react";
import { AddButton, SubtractButton } from "./components/CounterButtons";
import DisplayResult from "./components/DisplayResults";

function App() {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount((prev) => {
      if (prev >= 10) return prev;
      return prev + 1;
    });
  };

  const handleSubtract = () => {
    setCount((prev) => {
      if (prev <= 0) return prev;
      return prev - 1;
    });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 text-gray-800">
      <div className="flex items-center gap-4">
        <AddButton onAdd={handleAdd} />
        <DisplayResult value={count} />
        <SubtractButton onSubtract={handleSubtract} />
      </div>
    </div>
  );
}

export default App;
