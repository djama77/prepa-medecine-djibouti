# Prépa Médecine Djibouti

## Accès direct aux sujets corrigés

[SVT](SVT.md) · [Chimie](Chimie.md) · [Français](Francais.md)

Chaque recueil propose 20 QCM et 2 exercices écrits. Dépliez « Voir le corrigé » après chaque question. Dans l’application, utilisez la rubrique « Sujets et corrigés » pour réviser librement.

Application autonome de préparation au concours d’entrée en première année de médecine à Djibouti. Les sujets sont originaux et non officiels. Les exercices ne sont attribués à aucune session.

## Démarrer

Télécharger index.html puis l’ouvrir dans un navigateur sur ordinateur ou téléphone. Sur Android, utiliser le gestionnaire de fichiers et choisir un navigateur autorisant JavaScript. Le fichier fonctionne hors ligne. Seuls les liens vers les sources nécessitent Internet.

## Parcours conseillé

1. Commencer par 10 questions de SVT sans chronomètre. Lire chaque explication et noter les notions à revoir.
2. Travailler les calculs de chimie en écrivant les conversions et les unités. Refaire les questions manquées depuis « Mes erreurs ».
3. En français, alterner compréhension, syntaxe et production écrite. Comparer sa rédaction avec le modèle proposé.
4. Terminer par une série mixte de 40 questions en deux heures. Cette formule est un choix pédagogique.

| Matière | QCM expliqués | Exercices à réponse libre |
| --- | ---: | --- |
| SVT | 20 | Analyse de données et génétique |
| Chimie | 20 | Dilution et titrage |
| Français | 20 | Synthèse et argumentation |

Chaque QCM a une seule réponse correcte. La note est égale à 20 multiplié par le nombre de bonnes réponses, divisé par le nombre de questions. Les omissions valent zéro. Les écrits sont autocorrigés et exclus de la note. Les dix derniers résultats et les erreurs sont conservés dans le navigateur si le stockage local est disponible. Les séries en cours et les brouillons écrits ne sont pas sauvegardés.

## Sources et annales

Le [calendrier 2024 de l’Université de Djibouti](https://www.univ.edu.dj/wp-content/uploads/2024/06/CONCOURS-VF-724x1024.jpg) mentionne le français, les SVT et la chimie. Consulter la [Faculté de médecine](https://www.univ.edu.dj/?page_id=6271) pour les informations institutionnelles. Vérifier le règlement de sa session. Aucun sujet officiel de SVT de 2022 à 2025 n’a été authentifié pour cette édition.

Pour référencer une annale, consigner la source, la date, la matière, la session et le libellé de l’établissement. Vérifier que le document concerne l’entrée en première année à Djibouti. Privilégier un lien vers la source et vérifier les droits avant toute redistribution.

## Développement

Le fichier index.html contient le style, les données et le code. Dans bank, une entrée contient dans l’ordre la matière, le thème, la question, quatre propositions, l’indice de la solution à partir de zéro et l’explication. Les exercices ouverts figurent dans written. Pour vérifier la logique, lancer `node test.cjs` avec Node.js 18 ou ultérieur. Les tests simulent le navigateur et ne contrôlent pas le rendu visuel.

## Dépôt GitHub

Après extraction, déposer index.html, README.md et test.cjs à la racine du dépôt. Le fichier HTML seul suffit pour utiliser l’application.
