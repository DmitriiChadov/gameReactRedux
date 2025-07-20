import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { store } from "./store";

const root = ReactDOM.createRoot(document.getElementById("root"));
function render() {
  root.render(<App />);
}

store.subscribe(render);

render();
