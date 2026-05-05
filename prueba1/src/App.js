import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Angel Altan 1031222
        </p>
        <Saludo nombre="Anthony" />
      </header>
    </div>
  );
}

export default App;
