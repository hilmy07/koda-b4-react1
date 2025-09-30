// components/CounterButtons.jsx
import React from "react";

export const AddButton = ({ onAdd }) => {
  return (
    <button
      onClick={onAdd}
      className="bg-blue-500 px-4 py-2 rounded text-white hover:bg-blue-600"
    >
      +
    </button>
  );
};

export const SubtractButton = ({ onSubtract }) => {
  return (
    <button
      onClick={onSubtract}
      className="bg-red-500 px-4 py-2 rounded text-white hover:bg-red-600"
    >
      -
    </button>
  );
};
