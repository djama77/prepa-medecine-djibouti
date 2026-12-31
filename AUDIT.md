# Audit fonctionnel • Prépa Médecine Djibouti

Base examinée sur main au commit 46766a8. Les 60 QCM et 6 écrits sont des entraînements. Les six références d’annales et 160 commentaires déjà présents sont conservés. Les PDF externes exigent Internet. Les sujets de SVT de 2022 à 2025 restent à authentifier.

| Constat initial | Correction et périmètre |
| --- | --- |
| Le fichier HTML téléchargé fonctionne seul mais le site ne se rechargeait pas hors connexion | Manifeste, icônes et cache des ressources internes via service worker. Attendre la confirmation dans Mon espace avant de quitter le réseau. |
| Un seul historique par navigateur | Historique local par profil et file IndexedDB. Les erreurs et les brouillons ne sont pas transmis. Les anciennes séries restent dans le profil invité. |
| Pas de compte ni de base | Supabase Auth par courriel et mot de passe, table attempts, règles par utilisateur. Chaque nouvelle série terminée en étant connecté transmet matière, note, effectif, date et identifiants. Les dix derniers résultats apparaissent dans Mon espace. |
| Pas de tuteur | Route serveur réservée aux comptes autorisés. Aucune clé secrète dans le code client. |
| Historique injecté dans le HTML | Échappement des données locales et insertion des résultats distants sous forme de texte. |

## Exploitation

Sur Android, ouvrir le site en HTTPS puis choisir Installer ou Ajouter à l’écran d’accueil. Une première visite en ligne est indispensable. Ne pas effacer les données du navigateur avant synchronisation. Les résultats locaux restent sur le terminal après déconnexion. Sur un appareil partagé, effacer la progression locale après synchronisation. Une série en cours ne survit pas à un rechargement. Une session expirée peut nécessiter une nouvelle connexion. La suppression des scores distants ne supprime pas le compte ni les files hors ligne des autres appareils.

Dans Supabase Auth, vérifier Site URL pour le retour après confirmation du courriel. Si nécessaire, revenir manuellement au site après confirmation. Prévoir un SMTP dédié avant diffusion à grande échelle. Le schéma SQL est déjà appliqué. La clé publique du navigateur est prévue pour ce rôle. Ne jamais la remplacer par une clé de service.

Le tuteur est désactivé sans OPENAI_API_KEY et TUTOR_USERS (UUID Supabase autorisés, séparés par des virgules) dans Vercel, puis redéploiement. TUTOR_MODEL est facultatif. Le tuteur reçoit uniquement la question, sa solution et la réponse sélectionnée. L’usage de l’API peut être facturé. Prévoir un quota serveur avant ouverture large. Aucun envoi de photo ni génération automatique d’annales. Les réponses IA demandent une vérification.

## Contrôles

- node test.cjs vérifie les exercices, les annales et la notation avec un navigateur simulé.
- Chromium mobile simulé à 360 px, rechargement hors réseau après installation du cache, série de 10 questions terminée, correction et enregistrement IndexedDB.
- Test SQL transactionnel avec deux identités temporaires, résultat visible par son propriétaire et invisible pour la seconde identité. Transaction annulée.
- À vérifier en conditions réelles avec deux appareils, inscription par courriel et accès au fournisseur IA. Cet audit est fonctionnel et ne constitue pas une certification.
