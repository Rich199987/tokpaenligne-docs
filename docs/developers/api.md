# Documentation de l'API TokpaEnLigne

## Introduction

L'API de **TokpaEnLigne** permet aux développeurs d'interagir avec la plateforme de manière programmatique. Elle offre des points de terminaison pour accéder aux données des utilisateurs, des produits, des commandes, et bien plus encore.

## Authentification

Pour accéder aux points de terminaison de l'API, une authentification est requise. Les utilisateurs doivent obtenir un jeton d'accès en utilisant leurs identifiants.

### Obtention d'un jeton d'accès

**POST** `/api/auth/login`

**Corps de la requête :**
```json
{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

**Réponse :**
```json
{
  "token": "your_access_token"
}
```

## Points de terminaison

### Utilisateurs

- **GET** `/api/users`
  - Récupère la liste des utilisateurs.
  
- **GET** `/api/users/{id}`
  - Récupère les détails d'un utilisateur spécifique.

### Produits

- **GET** `/api/products`
  - Récupère la liste des produits disponibles.

- **POST** `/api/products`
  - Ajoute un nouveau produit.
  
**Corps de la requête :**
```json
{
  "name": "Nom du produit",
  "price": 100,
  "description": "Description du produit",
  "category": "Catégorie"
}
```

### Commandes

- **GET** `/api/orders`
  - Récupère la liste des commandes.

- **POST** `/api/orders`
  - Crée une nouvelle commande.

**Corps de la requête :**
```json
{
  "userId": 1,
  "productIds": [1, 2, 3],
  "paymentMethod": "credit_card"
}
```

## Exemples d'utilisation

### Exemple de récupération des produits

```javascript
fetch('/api/products', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${your_access_token}`
  }
})
.then(response => response.json())
.then(data => console.log(data));
```

## Conclusion

L'API de TokpaEnLigne est conçue pour être simple et efficace, permettant aux développeurs d'intégrer facilement des fonctionnalités de la plateforme dans leurs propres applications. Pour plus d'informations, consultez les autres sections de la documentation.