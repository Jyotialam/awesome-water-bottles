import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/Bottles/Bottles";

//data load from this 
const bottlesPromise = fetch("bottles.json").then((res) =>
  res.json()
);
//data load from Github raw link
// const bottlesPromise2 =fetch('https://raw.githubusercontent.com/Jyotialam/bottles-data/refs/heads/main/bottles.json')
// .then(res=>res.json())
function App() {
  return (
    <>
      <h1>Buy Awesome water Bottle</h1>
      <Suspense fallback={<h3>Bottles are Loading...</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
