import React from "react";
import { Provider } from "react-redux";
import Game from "./components/Game/Game";
import { store } from "./store";

const App = () => {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Tick-Tack-Toe</h1>
        <Game />
      </div>
    </Provider>
  );
};

export default App;
