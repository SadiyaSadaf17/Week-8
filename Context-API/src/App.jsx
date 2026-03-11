import React from "react";
import A from "./components/A";
import B from "./components/B";
import C from "./components/C";

function App() {
  return (
    <div className="flex flex-col md:flex-row justify-around items-center gap-6 p-4">
      <A />
      <B />
      <C />
    </div>
  );
}

export default App;