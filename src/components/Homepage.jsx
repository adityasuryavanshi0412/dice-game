import './Homepage.css';
const Homepage = (props) => {
  return (
    <>
      <div className="homeContainer">
        <div className="imgContainer">
          <img src="dices.png" alt="dices image" />
        </div>
        <div className="rightContainer">
          <h1>DICE GAME</h1>
          <button onClick={props.changePage}>Play Now</button>
        </div>
      </div>
    </>
  );
};

export default Homepage;
