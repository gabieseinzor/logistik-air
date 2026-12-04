# LogistikAir

Petit outil pour affecter des colis à des véhicules électriques sans dépasser leur charge maximale.

## Lancer le projet

```bash
npm install     # installe les dépendances
ng serve        # lance l'application sur http://localhost:4200
ng test         # lance les tests unitaires
ng build        # compile le projet pour la production
```

## Jeu d'essai

| Cas                  | Action                                                         | Résultat attendu                                       | Résultat obtenu |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------------------ | --------------- |
| Dépassement de poids | Affecter un colis de 200 kg au Cargo-Bike (150 kg max)         | Affectation refusée, message d'erreur affiché          | [à compléter]   |
| Injection XSS        | Afficher le colis PKG-103 (`<img src=x onerror=alert('XSS')>`) | Le texte s'affiche tel quel, aucun script ne s'exécute | [à compléter]   |

## Note technique

I use @Service() to keep the data and the rules in one place.
With inject(), each component can use this service easily.
A signal is a value that updates the screen when it changes.
A computed value, like the total weight, is calculated from other signals.
The parent sends data to the child with input.
The child sends an event to the parent with output.
Angular is safe against XSS. With {{ }}, text stays text.
So a bad script in a name is shown, but never run.
