import React, { useState, useReducer } from "react";

import resReducer from "../Reducers/ResReducers";

function Calc() {
  const [firstNumber, setFirstNumber] = useState("");
  const [secendNumber, setsecendNumber] = useState("");
  const [resault, dispatch] = useReducer(resReducer, "");

  function numberSum() {
    dispatch({
      type: "sum",
      payload: {
        fNumber: firstNumber,
        sNumber: secendNumber,
      },
    });
  }


  function numberMulti() {
    dispatch({
      type: "mutli",
      payload: {
        fNumber: firstNumber,
        sNumber: secendNumber,
      },
    });
  }

  function numberDivide() {
    dispatch({
      type: "divide",
      payload: {
        fNumber: firstNumber,
        sNumber: secendNumber,
      },
    });
  }

  function numberSub() {
    dispatch({
      type: "sub",
      payload: {
        fNumber: firstNumber,
        sNumber: secendNumber,
      },
    });
  }

  return (
    <>
      <div>
        <label>First Number</label>
        <input
          type="number"
          placeholder="First Number"
          value={firstNumber}
          onChange={(e) => setFirstNumber(e.target.value)}
        />
      </div>

      <div>
        <label>Second Number</label>
        <input
          type="number"
          placeholder="Second Number"
          value={secendNumber}
          onChange={(e) => setsecendNumber(e.target.value)}
        />
      </div>

      <div>
        <button onClick={numberSum}>Sum</button>
        <button onClick={numberMulti}>Multiply</button>
        <button onClick={numberDivide}>Divide</button>
        <button onClick={numberSub}>Subtract</button>
      </div>

      <h5>{resault}</h5>
      {/* <h3>{res}</h3> */}
    </>
  );
}

export default Calc;
