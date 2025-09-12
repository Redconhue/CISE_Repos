import React, { Component } from "react";
import './App.css';

interface State {
  count: number;
}

class App extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  makeIncrementer = (amount: number) => () => {
    this.setState((prevState: State) => ({
      count: prevState.count + amount,
    }));
  };

  increment = this.makeIncrementer(1);

  render() {
    return (
      <div className="App">
        <p>Count：{this.state.count}</p>
        {/* 点击按钮调用increment函数，更新count */}
        <button onClick={this.increment}>Increment count</button>
      </div>
    );
  }
}

export default App;
