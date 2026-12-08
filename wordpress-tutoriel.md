# Tutoriel — Créer son site avec WordPress (offre gratuite)

Ce guide suit le parcours complet de la création d'un site sur [WordPress.com](https://wordpress.com) avec l'**offre gratuite** : on comprend ce qu'elle permet, on crée le site, on choisit un thème, on modifie la page d'accueil, on ajoute des pages et des images, puis on publie. Des tutos pas à pas permettent ensuite de s'entraîner, et la dernière partie présente d'autres outils, comme Squarespace ou Wix.

> **À savoir :** WordPress change régulièrement son interface. Selon le thème, l'offre ou la langue du compte, un bouton peut porter un nom un peu différent ou se trouver ailleurs. Si on ne le trouve pas, on cherche le mot-clé dans le menu : la logique reste la même.

## Sommaire

1. [Comprendre le vocabulaire](#1-comprendre-le-vocabulaire)
2. [Ce que permet l'offre gratuite](#2-ce-que-permet-loffre-gratuite)
3. [Créer son site](#3-créer-son-site)
4. [Se repérer et naviguer](#4-se-repérer-et-naviguer)
5. [Choisir un thème](#5-choisir-un-thème)
6. [Modifier les polices et les couleurs](#6-modifier-les-polices-et-les-couleurs)
7. [Modifier la page d'accueil](#7-modifier-la-page-daccueil)
8. [Ajouter une page](#8-ajouter-une-page)
9. [Travailler avec les blocs](#9-travailler-avec-les-blocs)
10. [Ajouter des images](#10-ajouter-des-images)
11. [Ajouter une page au menu](#11-ajouter-une-page-au-menu)
12. [Récapitulatif : où modifier quoi ?](#12-récapitulatif--où-modifier-quoi-)
13. [Vérifier et publier](#13-vérifier-et-publier)
14. [Tutos pas à pas](#14-tutos-pas-à-pas)
15. [Les alternatives à WordPress](#15-les-alternatives-à-wordpress)

---

## 1. Comprendre le vocabulaire

Quelques mots reviennent partout. Autant les connaître dès le départ :

| Mot | Ce que ça veut dire |
|---|---|
| **Site** | L'ensemble de ce que les visiteurs peuvent consulter |
| **Page** | Un contenu durable : Accueil, À propos, Contact... |
| **Article** | Un contenu daté, comme un billet de blog |
| **Thème** | L'habillage du site : mise en page, couleurs, polices |
| **Bloc** | Une brique de contenu : un titre, un paragraphe, une image, un bouton... |
| **Composition** (*pattern*) | Un groupe de blocs déjà mis en page, prêt à l'emploi : une section « À propos », une grille de photos... |
| **Modèle** (*template*) | La mise en page commune à un type de contenu : toutes les pages, tous les articles... |
| **Partie de modèle** | Un morceau répété sur tout le site, comme l'en-tête ou le pied de page |
| **Tableau de bord** | L'espace d'administration du site, invisible pour les visiteurs |
| **Bibliothèque de médias** | L'endroit où sont stockés les images et autres fichiers envoyés |

Une page WordPress, c'est simplement **une pile de blocs**. Une fois cette idée comprise, tout le reste devient plus simple.

> **WordPress.com ou WordPress.org ?** Ce guide utilise **WordPress.com** : un service en ligne où WordPress s'occupe de l'hébergement, des mises à jour et de la sécurité. **WordPress.org**, c'est le logiciel gratuit qu'on installe soi-même chez un hébergeur payant : plus de liberté, mais plus de technique (voir la partie 15).

---

## 2. Ce que permet l'offre gratuite

L'offre gratuite n'a pas de date d'expiration : on peut garder son site aussi longtemps qu'on veut. Elle suffit largement pour une page perso, un portfolio simple ou un blog.

### Ce qu'on peut faire

| Fonction | Dans l'offre gratuite |
|---|---|
| Créer des pages et des articles | ✅ Sans limite de nombre |
| Choisir un thème | ✅ Parmi les **thèmes gratuits** |
| Modifier la page d'accueil, l'en-tête, le pied de page | ✅ Avec l'éditeur de site |
| Changer les polices et les couleurs | ✅ Parmi celles proposées par le thème |
| Ajouter images, galeries, vidéos YouTube, boutons... | ✅ Avec les blocs |
| Ajouter un formulaire de contact | ✅ Avec le bloc **Formulaire** |
| Voir les statistiques de visite | ✅ Statistiques de base |
| Rendre le site public ou privé | ✅ |

### Ce qui demande une offre payante

| Limite | Ce que ça change |
|---|---|
| **Adresse en `.wordpress.com`** | Le site s'appelle `monsite.wordpress.com`. Un nom de domaine à soi (`monsite.fr`) demande une offre payante. |
| **Publicités** | WordPress.com peut afficher des publicités sur le site, ainsi qu'une mention WordPress en bas de page. |
| **Stockage limité** | Environ 1 Go pour les images et les fichiers : suffisant si on évite les photos trop lourdes. |
| **Pas d'extensions** (*plugins*) | On ne peut pas ajouter de fonctions supplémentaires : boutique, réservation, etc. |
| **Pas de thèmes premium ni de thème envoyé soi-même** | On reste sur les thèmes gratuits du catalogue. |
| **Pas de CSS personnalisé ni de polices à soi** | On personnalise uniquement avec les réglages proposés. |

> Les offres et leurs limites évoluent : pour connaître le détail exact, on consulte la page [Tarifs de WordPress.com](https://wordpress.com/pricing/).

**En pratique :** pour un projet de cours, une page perso ou un premier site, l'offre gratuite suffit. On ne pense à une offre payante que si on a besoin d'un nom de domaine à soi, de retirer les publicités ou d'une fonction précise (boutique, extension...).

---

## 3. Créer son site

On part du principe que le compte WordPress.com est déjà créé.

1. Aller sur [my.wordpress.com/sites](https://my.wordpress.com/sites).
2. Cliquer sur **Ajouter un site** (ou **Créer un site**).
3. Choisir l'adresse du site : on tape un nom, et WordPress propose des adresses.
4. Sélectionner l'adresse **gratuite**, celle qui se termine par `.wordpress.com`. WordPress met souvent en avant des noms de domaine payants : on les ignore.
5. Choisir l'offre : cliquer sur **Commencer avec l'offre gratuite** (le lien est parfois discret, sous les offres payantes).
6. Répondre aux questions sur l'objectif du site, ou les passer : elles servent seulement à proposer des réglages adaptés.
7. Donner un **nom au site** : c'est le titre affiché en haut des pages. Il pourra être changé ensuite dans **Réglages → Général**.

Le site est créé. Il est d'abord en mode **« Bientôt disponible »** : on peut travailler tranquillement, les visiteurs ne voient pas encore le contenu.

**Conseil :** l'adresse en `.wordpress.com` ne se change pas facilement après coup. On prend quelques secondes pour en choisir une courte et lisible, par exemple `prenom-nom.wordpress.com`.

---

## 4. Se repérer et naviguer

Il y a trois endroits à connaître.

### La liste des sites

La page [my.wordpress.com/sites](https://my.wordpress.com/sites) affiche tous nos sites. C'est le point de départ : on peut y ouvrir un site existant ou en créer un nouveau.

### La barre du haut

Quand on est connecté et qu'on visite son site, une barre apparaît tout en haut de l'écran. Seules les personnes connectées à ce site la voient.

On passe la souris sur **le nom du site**, en haut à gauche, et un menu s'ouvre avec les raccourcis principaux, dont les thèmes et le tableau de bord.

### Le tableau de bord

Le tableau de bord réunit tous les réglages dans un menu sur la gauche. Voici les entrées les plus utiles :

| Menu | À quoi ça sert |
|---|---|
| **Pages** | Créer et modifier les pages |
| **Articles** | Créer et modifier les articles |
| **Médias** | Gérer les images et les fichiers |
| **Apparence** | Changer le thème et modifier le design |
| **Réglages** | Modifier le nom du site, la page d'accueil, la visibilité... |

**Pour bien distinguer les deux côtés :** le tableau de bord, c'est les coulisses ; le site, c'est la scène. On passe de l'un à l'autre en cliquant sur le nom du site dans la barre du haut.

---

## 5. Choisir un thème

Le thème donne au site son allure générale. On peut en changer plus tard : le contenu reste, seule sa présentation évolue, même s'il faut parfois réajuster quelques détails.

1. Passer la souris sur le **nom du site**, en haut à gauche.
2. Cliquer sur **Thèmes** dans le menu qui apparaît.
3. Cliquer sur **Parcourir**, un peu plus haut sur la page.
4. Filtrer pour afficher les **thèmes gratuits**.
5. Cliquer sur un thème pour voir sa démonstration, sur ordinateur, tablette et mobile.
6. Activer celui qu'on a choisi.

**Conseil :** on regarde surtout la structure du thème plutôt que ses photos ou ses textes de démonstration, car ils seront remplacés par les nôtres. On privilégie aussi un thème compatible avec l'**éditeur de site** (c'est le cas de la plupart des thèmes récents) : c'est lui qui permet de tout modifier, en-tête et pied de page compris.

---

## 6. Modifier les polices et les couleurs

Le réglage global permet de changer les polices **une seule fois pour tout le site**, sans repasser sur chaque page.

1. Dans le tableau de bord, aller dans **Apparence → Éditeur**.
2. Ouvrir **Styles**.
3. Cliquer sur **Typographie**.
4. Choisir un élément à modifier : texte, liens, titres, boutons...
5. Sélectionner la police, puis ajuster la taille et la graisse si besoin.
6. Cliquer sur **Enregistrer**.

Le même panneau **Styles** permet aussi de régler les **couleurs** du site. Beaucoup de thèmes proposent des **variantes de style** toutes prêtes : un clic change d'un coup les couleurs et les polices. C'est un bon point de départ, qu'on peut ensuite ajuster.

Avec un thème plus ancien, ces réglages se trouvent souvent dans **Apparence → Personnaliser**.

> **Offre gratuite :** on utilise les polices proposées par le thème. Envoyer ses propres fichiers de polices demande une offre payante.

**Conseil :** deux polices suffisent, une pour les titres et une pour le texte. Au-delà, le site perd vite en lisibilité.

---

## 7. Modifier la page d'accueil

La page d'accueil est la première chose que voient les visiteurs. Elle se compose de trois zones :

```
┌──────────────────────────────┐
│  EN-TÊTE  (logo, titre, menu)│  ← commun à tout le site
├──────────────────────────────┤
│                              │
│  CONTENU de la page          │  ← propre à la page d'accueil
│                              │
├──────────────────────────────┤
│  PIED DE PAGE                │  ← commun à tout le site
└──────────────────────────────┘
```

### Ouvrir la page d'accueil dans l'éditeur

1. Dans le tableau de bord, aller dans **Apparence → Éditeur**.
2. L'éditeur s'ouvre en général directement sur la page d'accueil. Sinon, ouvrir **Pages** (ou **Modèles**) dans le menu de gauche et choisir la page d'accueil.
3. Cliquer sur l'aperçu pour passer en mode modification.

**Autre chemin :** en visitant son site, on clique sur **Modifier le site** dans la barre du haut.

### Remplacer le contenu de démonstration

Le thème arrive avec des textes et des images d'exemple. On les remplace un par un :

- **Un texte :** on clique dedans et on écrit par-dessus.
- **Une image :** on clique dessus, puis sur **Remplacer** dans la barre d'outils du bloc.
- **Un bouton :** on clique sur son texte pour le changer, puis sur l'icône de lien pour choisir la page vers laquelle il mène.
- **Une section entière qui ne sert pas :** on la sélectionne et on la supprime (menu **⋮ → Supprimer**).

**Astuce :** la **vue en liste** (l'icône à trois lignes en haut à gauche de l'éditeur) montre tous les blocs de la page, emboîtés les uns dans les autres. C'est le moyen le plus sûr de sélectionner exactement le bon bloc.

### Ajouter une section toute faite

1. Cliquer sur le **+** en haut à gauche.
2. Ouvrir l'onglet **Compositions**.
3. Choisir une catégorie : *À propos*, *Galerie*, *Appel à l'action*, *Témoignages*...
4. Cliquer sur une composition : elle s'ajoute à la page, il ne reste qu'à remplacer textes et images.

### Modifier l'en-tête et le pied de page

L'en-tête et le pied de page sont des **parties de modèle** : ce qu'on y change s'applique **à toutes les pages du site**.

- **Titre et logo :** dans l'en-tête, cliquer sur le titre du site pour le modifier, ou sur le bloc **Logo du site** pour envoyer une image.
- **Menu :** il se trouve dans le bloc **Navigation** de l'en-tête (voir la partie 11).
- **Pied de page :** on le modifie comme n'importe quel contenu, par exemple pour ajouter ses réseaux sociaux avec le bloc **Icônes de réseaux sociaux**.

Quand on enregistre, WordPress affiche la liste de tout ce qui a été modifié (la page, l'en-tête, les styles...). On vérifie, puis on clique sur **Enregistrer**.

### Choisir quelle page sert d'accueil

Par défaut, la page d'accueil peut afficher les derniers articles du blog. Pour afficher à la place une page qu'on a créée :

1. Aller dans **Réglages → Lecture**.
2. Dans **La page d'accueil affiche**, choisir **Une page statique**.
3. Sélectionner sa page dans la liste.
4. Enregistrer les modifications.

---

## 8. Ajouter une page

1. Dans le tableau de bord, cliquer sur **Pages**.
2. Cliquer sur **Ajouter une page**.
3. Choisir une composition de départ, ou fermer la fenêtre avec la croix pour partir d'une page vierge.
4. Écrire le titre là où c'est indiqué **Ajouter un titre**.
5. Ajouter le contenu sous forme de blocs (voir la partie suivante).
6. Cliquer sur **Publier**, puis de nouveau sur **Publier** pour confirmer.

Pour rendre cette page accessible aux visiteurs, il reste à l'ajouter au menu du site (voir la partie 11).

### Modifier, dupliquer ou supprimer une page

Depuis la liste **Pages** du tableau de bord, le menu **⋮** à côté de chaque page permet de :

- la **modifier** ;
- la **dupliquer**, pratique pour créer une page qui ressemble à une autre ;
- la **mettre à la corbeille** : elle y reste 30 jours, le temps de changer d'avis.

### Brouillon, publié, privé

| Statut | Qui peut la voir ? |
|---|---|
| **Brouillon** | Personne, à part nous |
| **Publié** | Tout le monde (une fois le site lancé) |
| **Privé** | Seulement les personnes connectées et autorisées sur le site |

Tant qu'on n'a pas cliqué sur **Publier**, la page reste un brouillon : on peut y revenir autant de fois qu'on veut. Le bouton **Aperçu** permet de voir le résultat sans publier.

---

## 9. Travailler avec les blocs

Toute la mise en page se construit dans l'éditeur, avec des blocs :

- **Pour ajouter un bloc :** cliquer sur le bouton **+**, puis choisir le type de bloc. On peut aussi taper `/` dans une ligne vide, puis le nom du bloc (`/image`, `/titre`...).
- **Pour modifier un bloc :** cliquer dessus. Une petite barre d'outils apparaît juste au-dessus.
- **Pour le déplacer :** utiliser les flèches de cette barre d'outils, ou la poignée de glisser-déposer.
- **Pour le supprimer :** ouvrir le menu **⋮** de la barre d'outils, puis choisir **Supprimer**.
- **Pour accéder aux réglages détaillés :** ouvrir le panneau latéral, à droite, avec l'icône de réglages en haut de l'écran. On y trouve les couleurs, les marges, la taille du texte du bloc sélectionné.

### Les blocs les plus utiles

| Bloc | À quoi il sert |
|---|---|
| **Titre** | Un titre de section (niveaux H2, H3...) |
| **Paragraphe** | Du texte |
| **Image** | Une image seule |
| **Galerie** | Plusieurs images en grille |
| **Bouton** | Un lien bien visible vers une page ou un site |
| **Colonnes** | Mettre des blocs côte à côte |
| **Couverture** | Une grande image de fond avec du texte par-dessus, idéale en haut de page |
| **Espacement** | Ajouter de l'air entre deux sections |
| **Intégration YouTube** | Afficher une vidéo en collant simplement son lien |
| **Formulaire** | Un formulaire de contact |

**En cas d'erreur :** `Cmd + Z` sur Mac ou `Ctrl + Z` sur Windows annule la dernière action. Et l'icône **Révisions** (dans le panneau de droite d'une page) permet de revenir à une version précédente.

---

## 10. Ajouter des images

### Dans une page

1. Dans l'éditeur, ajouter un bloc **Image**.
2. Cliquer sur **Téléverser** pour choisir un fichier sur son ordinateur, ou sur **Bibliothèque de médias** pour réutiliser une image déjà envoyée.
3. Ajuster la taille et l'alignement avec la barre d'outils du bloc.
4. Dans le panneau de droite, remplir le champ **Texte alternatif**.

Le **texte alternatif** décrit l'image en une courte phrase. Il est lu par les lecteurs d'écran utilisés par les personnes malvoyantes, et il aide aussi les moteurs de recherche à comprendre l'image.

### Dans la bibliothèque de médias

Toutes les images envoyées sont automatiquement rangées dans **Médias**. On peut aussi y déposer plusieurs fichiers à l'avance, pour les avoir sous la main.

### L'image mise en avant

C'est l'image qui représente une page ou un article, par exemple dans un aperçu partagé sur les réseaux sociaux. On la choisit dans le panneau de droite de l'éditeur, sous **Image mise en avant**.

Certains thèmes l'affichent aussi en haut de la page : si elle apparaît en double, on retire l'une des deux.

**Conseil :** avec l'offre gratuite, l'espace de stockage est limité. On évite donc les photos très lourdes, qui ralentissent aussi le site : sauf besoin particulier, une image de moins de 1 Mo fait l'affaire. Des outils gratuits comme [Squoosh](https://squoosh.app) permettent de réduire le poids d'une image en quelques secondes.

---

## 11. Ajouter une page au menu

Une page publiée n'apparaît pas forcément dans le menu. Pour l'y ajouter :

1. Aller dans **Apparence → Éditeur**.
2. Ouvrir la page d'accueil ou un modèle qui contient le menu.
3. Ouvrir la **vue en liste**, puis sélectionner le bloc **Navigation**. Il se trouve souvent à l'intérieur du bloc d'en-tête.
4. Cliquer sur le **+** du bloc Navigation.
5. Rechercher la page et la sélectionner.
6. Utiliser les flèches pour changer l'ordre si besoin.
7. Cliquer sur **Enregistrer**.

Si la page n'apparaît pas dans la recherche, c'est souvent qu'elle est encore en brouillon : seules les pages publiées sont proposées.

**Pour un lien vers un autre site** (par exemple le site officiel du groupe) : dans le bloc Navigation, on clique sur **+**, on colle l'adresse complète (`https://...`), puis on modifie le texte du lien.

---

## 12. Récapitulatif : où modifier quoi ?

| Je veux modifier... | Où ça se passe |
|---|---|
| Le nom du site, son slogan | **Réglages → Général** |
| L'icône du site (dans l'onglet du navigateur) | **Réglages → Général** → Icône du site |
| Le thème | Nom du site → **Thèmes** |
| Les polices et les couleurs de tout le site | **Apparence → Éditeur → Styles** |
| Le contenu de la page d'accueil | **Apparence → Éditeur**, puis la page d'accueil |
| Le logo, le menu, l'en-tête | **Apparence → Éditeur** → partie **En-tête** |
| Le pied de page | **Apparence → Éditeur** → partie **Pied de page** |
| Le contenu d'une autre page | **Pages** → cliquer sur la page |
| Quelle page sert d'accueil | **Réglages → Lecture** |
| Les images envoyées | **Médias** |
| La visibilité du site (public, privé, bientôt disponible) | **Réglages → Général** → Confidentialité |

---

## 13. Vérifier et publier

Avant de montrer son site, on prend quelques minutes pour le vérifier :

- [ ] Les pages sont publiées, et non restées en brouillon.
- [ ] Le menu mène aux bonnes pages.
- [ ] Les textes et images de démonstration du thème ont tous été remplacés.
- [ ] Les images s'affichent et ont un texte alternatif.
- [ ] Les boutons mènent au bon endroit.
- [ ] Le site reste lisible sur un téléphone (bouton d'aperçu mobile dans l'éditeur, ou directement sur son téléphone).

Tant que le site n'a pas été lancé, les visiteurs voient un message « Bientôt disponible ». Pour le rendre public, on clique sur le bouton de **lancement** du site, ou on passe par **Réglages → Général**, dans la partie consacrée à la visibilité.

---

## 14. Tutos pas à pas

Trois exercices pour mettre en pratique, du plus simple au plus complet. Chacun prend entre 15 et 30 minutes.

### Tuto 1 — Sa page perso en 30 minutes

**Objectif :** une page d'accueil qui présente qui on est, avec une photo et un moyen de nous contacter.

1. **Créer le site** avec l'adresse gratuite `prenom-nom.wordpress.com` (partie 3).
2. **Choisir un thème** simple, avec une seule colonne, par exemple un thème de type « portfolio » ou « personnel » (partie 5).
3. **Choisir une variante de style** dans **Apparence → Éditeur → Styles** pour fixer les couleurs (partie 6).
4. **Ouvrir la page d'accueil** dans l'éditeur et supprimer les sections dont on n'a pas besoin (partie 7).
5. **En haut de la page**, ajouter un bloc **Couverture** avec une photo et son prénom en grand titre.
6. **Juste en dessous**, un bloc **Titre** « Qui suis-je ? » et un **Paragraphe** de trois ou quatre phrases.
7. **Ajouter des Colonnes** (3 colonnes) pour présenter trois centres d'intérêt, chacun avec un titre et une phrase.
8. **Terminer par un Bouton** « Me contacter » qui renvoie vers son adresse mail (dans le lien, écrire `mailto:` suivi de l'adresse).
9. **Enregistrer**, regarder l'aperçu sur mobile, corriger si besoin.

✅ **C'est réussi si :** il ne reste aucun texte de démonstration et la page se lit bien sur téléphone.

### Tuto 2 — Ajouter une page « Contact » avec formulaire

**Objectif :** une page séparée, accessible depuis le menu, qui permet de nous écrire sans dévoiler notre adresse mail.

1. **Pages → Ajouter une page**, titre : « Contact » (partie 8).
2. Ajouter un **Paragraphe** d'introduction : « Une question, une idée ? Écrivez-moi. »
3. Taper `/formulaire` et choisir le bloc **Formulaire**, puis le modèle **Formulaire de contact**.
4. Vérifier dans le panneau de droite l'adresse qui reçoit les messages.
5. **Publier** la page.
6. **L'ajouter au menu** (partie 11).
7. Tester : envoyer un message depuis le site, et vérifier qu'il arrive bien (il apparaît aussi dans **Feedback** dans le tableau de bord).

✅ **C'est réussi si :** le lien « Contact » est dans le menu et le message de test est bien reçu.

### Tuto 3 — Une page « Galerie » ou « Projets »

**Objectif :** montrer ses réalisations, photos ou projets.

1. Préparer 6 à 9 images, chacune de moins de 1 Mo (partie 10).
2. **Pages → Ajouter une page**, titre : « Projets ».
3. Cliquer sur **+ → Compositions**, catégorie **Galerie** ou **Portfolio**, et en choisir une. Sinon, ajouter simplement un bloc **Galerie**.
4. Remplacer les images, et ajouter une **légende** courte sous chacune.
5. Remplir le **texte alternatif** de chaque image.
6. **Publier**, puis ajouter la page au menu.
7. Sur la page d'accueil, ajouter un **Bouton** « Voir mes projets » qui mène à cette page.

✅ **C'est réussi si :** on peut aller de l'accueil à la galerie, et revenir, sans passer par la barre d'adresse.

### Tutos et cours officiels

Pour aller plus loin, WordPress.com propose des ressources gratuites, sans inscription supplémentaire :

- [WordPress.com Learn](https://wordpress.com/learn/) : cours gratuits, webinaires et tutoriels vidéo, classés par niveau (en anglais, sous-titres possibles).
- [Le centre d'aide WordPress.com](https://wordpress.com/fr/support/) : une fiche pour chaque fonction, en français.
- [Learn WordPress](https://learn.wordpress.org/) : la plateforme d'apprentissage officielle du projet WordPress, avec des cours sur l'éditeur de blocs (valable aussi pour WordPress.com).

Fiches utiles du centre d'aide :

- [Les thèmes](https://wordpress.com/support/themes/)
- [L'éditeur de site](https://wordpress.com/support/site-editor/)
- [Changer les polices](https://wordpress.com/support/custom-fonts/)
- [Créer des pages](https://wordpress.com/support/pages/)
- [Les compositions de blocs](https://wordpress.com/support/wordpress-editor/block-pattern/)
- [Ajouter une image](https://wordpress.com/support/wordpress-editor/blocks/image-block/add-an-image/)
- [Gérer les médias](https://wordpress.com/support/media/)
- [Ajouter des liens au menu](https://wordpress.com/support/menus/add-links-to-a-menu/)
- [Le bloc Formulaire](https://wordpress.com/support/wordpress-editor/blocks/form-block/)

---

## 15. Les alternatives à WordPress

WordPress est loin d'être le seul outil pour créer un site sans coder. Selon le projet, un autre outil peut être plus simple ou plus adapté.

> **Prix indicatifs (décembre 2026)**, en abonnement annuel. Les tarifs changent souvent : on vérifie sur le site de chaque outil avant de choisir.

| Outil | Gratuit ? | Points forts | Points faibles | Idéal pour |
|---|---|---|---|---|
| **WordPress.com** | ✅ Offre gratuite permanente | Très complet, évolutif, énorme communauté | Interface parfois déroutante, publicités en gratuit | Blog, site perso, site qui va grandir |
| **[Wix](https://www.wix.com)** | ✅ Offre gratuite permanente | Glisser-déposer très libre, nombreux modèles | Publicités bien visibles en gratuit ; changer de modèle oblige à refaire le site | Débuter sans contrainte de mise en page |
| **[Squarespace](https://www.squarespace.com)** | ❌ Essai gratuit de 14 jours, puis à partir d'environ 16 à 19 $ / mois | Modèles très soignés, résultat élégant sans effort, tout inclus | Payant, moins de liberté que Wix | Portfolio, photographe, artiste, petite boutique |
| **[Google Sites](https://sites.google.com)** | ✅ Gratuit avec un compte Google | Très simple, s'intègre à Google Drive, Docs, Agenda | Peu de choix de design | Site de classe, projet de groupe, intranet |
| **[Carrd](https://carrd.co)** | ✅ Gratuit pour des sites simples | Ultra simple et rapide, pages uniques très jolies | Limité à une seule page | Carte de visite en ligne, lien en bio |
| **WordPress.org** (auto-hébergé) | Logiciel gratuit, mais hébergement payant (quelques € / mois) | Liberté totale : extensions, thèmes, code | Il faut gérer l'hébergement, les mises à jour, la sécurité | Projets avancés, quand on veut tout contrôler |

### Lequel choisir ?

- **On veut du gratuit et pouvoir évoluer :** WordPress.com.
- **On veut placer les éléments librement, au pixel près :** Wix.
- **On veut un résultat très beau rapidement, et payer ne pose pas de problème :** Squarespace.
- **On veut un site simple à plusieurs, sans se compliquer la vie :** Google Sites.
- **On n'a besoin que d'une seule page :** Carrd.
- **On veut tout maîtriser, quitte à mettre les mains dans la technique :** WordPress.org.

**Bon à savoir :** passer d'un outil à l'autre n'est pas automatique. On peut toujours recopier ses textes et ses images, mais la mise en page est à refaire. D'où l'intérêt de bien choisir dès le départ, en fonction de ce dont on aura besoin dans six mois.

---

## En résumé

1. **On comprend l'offre** : gratuite, complète pour débuter, avec une adresse en `.wordpress.com`.
2. **On crée le site** et on se repère : la liste des sites, la barre du haut, le tableau de bord.
3. **On habille** : le thème, puis les polices et les couleurs.
4. **On remplit** : la page d'accueil, d'autres pages, des blocs et des images.
5. **On relie** : le menu et la page d'accueil.
6. **On publie** : on vérifie, puis on lance le site.

Le meilleur moyen d'apprendre reste d'essayer : on peut annuler presque tout, alors on ne doit pas avoir peur de cliquer.
