import React from 'react';
import './App.css';
import UserList from './UserList';

function App() {
  return (
    <div className="App">
      <header>
        <h1>Application Utilisateurs</h1>
        <p>Liste des utilisateurs récupérée depuis l'API JSONPlaceholder</p>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;
