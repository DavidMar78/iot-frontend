import Sensor from "./components/Sensor";

function App() {
  return (

      <div className="main-container">
          <div className="header">
              <h1>Dashboard</h1>
          </div>
          <div>
              <Sensor />
          </div>
      </div>
  );
}

export default App;