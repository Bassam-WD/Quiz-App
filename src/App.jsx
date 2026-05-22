import { useState } from "react";
import Header from "./components/Header";
import ReadyStart from "./components/ReadStart";
import Quiz from "./components/Quiz";

function App() {
  const [readyStart, setReadyStart] = useState(false);

  return (
    <>
      <Header />
      <main>{readyStart ? <Quiz /> : <ReadyStart setReadyStart={setReadyStart} />}</main>
    </>
  );
}

export default App;
