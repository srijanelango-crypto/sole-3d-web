import Showroom from "./components/Showroom";
import "./App.css";

function App() {
  return (
    <main className="main">
      <div className="showroom">
        <Showroom />
      </div>

      <div className="instructions">
        DRAG TO EXPLORE • SCROLL TO ZOOM
      </div>
    </main>
  );
}

export default App;
