import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((count) => count + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-fuchsia-100">
      <div>{count}</div>
      <button
        className="bg-fuchsia-500 text-white p-2 rounded cursor-pointer"
        onClick={handleIncrement}
      >
        Add Counter
      </button>
    </div>
  );
};

export default App;
