import React from "react";
class Counter extends React.Component {
  constructor(props) {
    //give access to parent
    super(props);
    this.state = { count: 5 };
    //Manually bind the ths keyword with the function.
    //in this way we give handleDecrement method access to the current component instance again.
    this.handleDecrement = this.handleDecrement.bind(this);
  }
  handleDecrement() {
    console.log(this);
    //update state basd on current state
    this.setState((curState) => {
      return { count: curState.count - 1 };
    });
    //another way
    // this.setState({ count: 10 });
  }
  render() {
    //we are not allowed to define functions here
    //but allowed to write simple logic like this
    const date = new Date("july 12 2025");
    date.setDate(date.getDate() + this.state.count);
    return (
      <div>
        <button onClick={this.handleDecrement}>-</button>
        <span>
          {date.toDateString()}
          {this.state.count}
        </span>
      </div>
    );
  }
}
export default Counter;
