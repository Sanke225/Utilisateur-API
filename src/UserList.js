import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((reponse) => {
        setListOfUser(reponse.data);
        setChargement(false);
      })
      .catch((erreur) => {
        console.log('Erreur:', erreur);
        setChargement(false);
      });
  }, []);

  if (chargement) {
    return <p className="chargement">Chargement des utilisateurs...</p>;
  }

  return (
    <div className="user-list">
      <h2>Liste des Utilisateurs</h2>
      <div className="users-container">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p><strong>Nom d'utilisateur:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Téléphone:</strong> {user.phone}</p>
            <p><strong>Ville:</strong> {user.address.city}</p>
            <p><strong>Site web:</strong> {user.website}</p>
            <p><strong>Entreprise:</strong> {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
