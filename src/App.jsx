import { useState } from "react";
import "./App.css";
import Homepage from "./components/Homepage";
import Gamepage from "./components/Gamepage";
import Winner from "./components/Winner";
import LoseGame from "./components/LoseGame";

function App() {
  const [Win, setWin] = useState(false);
  const [Page, setPage] = useState(true);
  const [Lose, setLose] = useState(false);

  const changePage = () => {
    setPage((prev) => !prev);
  };

  return (
    <div className="App">
      {Page ? (
        <Homepage changePage={changePage} />
      ) : Win ? (
        <Winner />
      ) : Lose ? (
        <LoseGame />
      ) : (
        <Gamepage setWin={setWin} setLose={setLose} />
      )}
    </div>
  );
}

export default App;
