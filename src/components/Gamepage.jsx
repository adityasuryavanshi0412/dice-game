import React, { useEffect, useState } from "react";
import "./Gamepage.css";

const Gamepage = (props) => {
  const [ruleBox, setruleBox] = useState("ruleHide");
  const [GenerateNumber, setGenerateNumber] = useState(1);
  const [SelectedNum, setSelectedNum] = useState();
  const [Score, setScore] = useState(0);

  const arr = [1, 2, 3, 4, 5, 6];

  const random = (min, max) => {
    return Math.floor(Math.random() * (max - min)) + min;
  };

  const randomGenerate = () => {
    if (SelectedNum == null) {
      alert("Please select a number first");
      return;
    }

    const N = random(1, 7);
    setGenerateNumber(N);

    if (SelectedNum === N) {
      props.setWin(true);
      setScore(0);
    } else {
      setScore((prev) => prev - 2);
    }

    setSelectedNum(null);
  };

  useEffect(() => {
    if (Score <= -16) {
      props.setLose(true);
    }
  }, [Score]);

  const selectNumber = (elem) => {
    setSelectedNum(elem);
  };

  return (
    <div className="gameContainer">
      <div className="top">
        <div className="topLeft">
          <h1>{Score}</h1>
          <p>Total Score</p>
        </div>
        <div className="topRight">
          <div className="boxes">
            {arr.map((Elem, i) => {
              return (
                <span
                  onClick={() => selectNumber(Elem)}
                  className="box"
                  key={i}
                >
                  {Elem}
                </span>
              );
            })}
          </div>
          <div className="rightText">Selected Number is</div>
          <span className="selectNum">{SelectedNum}</span>
        </div>
      </div>

      <div className="mainContainer">
        <img
          onClick={randomGenerate}
          src={`dices/dice_${GenerateNumber}.png`}
        />
        <p>Click on Dice to Roll</p>
        <button onClick={() => setScore(0)} className="btn1">
          Reset Score
        </button>
        <button onClick={() => setruleBox("ruleShow")} className="btn2">
          Show Rules
        </button>

        <div className={ruleBox}>
          <p>
            <strong>How to Play dice game</strong>
          </p>
          <br />
          <p>Select any number</p>
          <p>Click on dice image</p>
          <p>
            after click on dice if selected number is equal to dice number you
            will get same point as dice if you get wrong guess then 2 point will
            be deductecd.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Gamepage;
