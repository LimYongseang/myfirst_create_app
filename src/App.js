import logo from './logo.svg';
import './App.css';
import {createRoot} from "react-dom/client";
import Menu from "./Menu";
import data from "./data/recipes.json";

function App() {
  return (
    <>

    <Menu recipes = {data}/>
    </>
  );
}

export default App;
