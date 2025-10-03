import React from "react";
import "./App.css";

// Composant pour afficher 
function DisplayItem(props) {
  if (props.color !== "") {
    return <li>{props.label} : {props.value}</li>;
  } else {
    return <li>{props.label} non définie</li>;
  }
}

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "",  //Marque
      model: "",   //modèle
      color: "" // Couleur
    };

    this.changeBrand = this.changeBrand.bind(this);
    this.changeModel = this.changeModel.bind(this);
    this.changeColor = this.changeColor.bind(this);
  }

  changeBrand(event) {
    this.setState({ brand: event.target.value });
  }

  changeModel(event) {
    this.setState({ model: event.target.value });
  }

  changeColor(event) {
    this.setState({ color: event.target.value });
  }

  render() {
    return (
      <div className="App">
        <header>
          <h1>Ma voiture</h1>
        </header>

        <main>
          <h2>Ses caractéristiques</h2>
          <ul>
            <DisplayItem label="Marque" value={this.state.brand} />
            <DisplayItem label="Modèle" value={this.state.model} />
            <DisplayItem label="Couleur" value={this.state.color} />
          </ul>

          <form>
            <label htmlFor="brand">Choisissez la marque</label>
            <select
              id="brand"
              value={this.state.brand}
              onChange={this.changeBrand}
            >
              <option value="">-- Veuillez faire un choix --</option>
              <option value="Ford">Ford</option>
              <option value="Renault">Renault</option>
              <option value="Peugeot">Peugeot</option>
              <option value="BMW">BMW</option>
              <option value="Toyota">Toyota</option>
            </select>

            <label htmlFor="model">Choisissez le modèle</label>
            <select
              id="model"
              value={this.state.model}
              onChange={this.changeModel}
            >
              <option value="">-- Veuillez faire un choix --</option>
              <option value="Escort">Escort</option>
              <option value="Clio">Clio</option>
              <option value="308">308</option>
              <option value="X5">X5</option>
              <option value="Corolla">Corolla</option>
            </select>

            <label htmlFor="color">Choisissez la couleur</label>
            <select
              id="color"
              value={this.state.color}
              onChange={this.changeColor}
            >
              <option value="">-- Veuillez faire un choix --</option>
              <option value="Blanc">Blanc</option>
              <option value="Bleu">Bleu</option>
              <option value="Noir">Noir</option>
              <option value="Rouge">Rouge</option>
              <option value="Vert">Vert</option>
            </select>
          </form>
        </main>
      </div>
    );
  }
}

export default App;




/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/
