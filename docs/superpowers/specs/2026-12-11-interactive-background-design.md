# Parcours interactif du portfolio

## Intent
Remplacer les deux longues timelines du parcours par des accordéons compacts permettant de choisir chaque expérience ou formation.

## Goals
- Afficher une liste courte avec date, organisation, poste/diplôme et état ouvert/fermé.
- Ouvrir le premier élément au chargement.
- Montrer les missions, tags, impacts ou informations complémentaires uniquement dans l’élément ouvert.
- Conserver les sections Langues, Intérêts et Certifications.
- Rester accessible au clavier, lisible sur mobile et cohérent avec l’identité rouge/noir.

## Non-goals
- Modifier les données du CV.
- Modifier le contenu des certifications.
- Changer les sections hors du parcours.

## Approach
Utiliser des éléments natifs `<details>/<summary>` pour chaque entrée. L’accordéon sera rendu depuis `drawJ()` afin de rester compatible avec les données locales administrateur et les données multilingues. Une entrée peut être ouverte à la fois dans chaque colonne.

## State and interaction
- Expérience 1 ouverte par défaut.
- Les formations sont toutes fermées par défaut.
- La première ligne reste une ligne compacte dans son état fermé.
- Enter/Espace et les méthodes natives activent les `<summary>`.
- Un indicateur rouge explicite « +/− » indique l’état.
