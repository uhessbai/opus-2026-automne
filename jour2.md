# Jour 2 — Programmer un jeu : le Snake

## Le Snake, c'est quoi ?

Le Snake (« serpent » en anglais) est l'un des jeux vidéo les plus simples et les plus connus. Le principe tient en une phrase :

> On dirige un serpent qui avance tout seul. Il doit manger de la nourriture pour grandir, sans jamais toucher un mur ni sa propre queue.

L'idée date des années 1970, dans les salles d'arcade. Elle est devenue célèbre à la fin des années 1990, quand une version était installée d'office sur des millions de téléphones portables.

**Pourquoi on l'a choisi ?** Parce qu'en quelques règles seulement, il contient presque tout ce qu'on retrouve dans n'importe quel jeu vidéo : un **écran découpé en cases**, une **boucle de jeu**, des **commandes au clavier**, des **collisions** et un **score**. Si on comprend le Snake, on comprend comment fonctionnent les jeux.

---

## Avant de coder : décomposer le problème

Un programme, même un jeu, ce n'est jamais un gros bloc magique. C'est une suite de **petits problèmes simples** qu'on résout un par un.

Avant d'écrire la moindre ligne, on se pose donc la question : *qu'est-ce que le jeu doit savoir faire ?*

1. Afficher un terrain de jeu.
2. Afficher un serpent dessus.
3. Faire avancer le serpent tout seul.
4. Changer sa direction avec les flèches du clavier.
5. Faire apparaître de la nourriture.
6. Faire grandir le serpent quand il mange.
7. Perdre si le serpent touche un mur ou lui-même.
8. Compter les points.

Chacune de ces étapes est un petit programme à elle seule. On les construit dans l'ordre, et on **teste après chaque étape**. C'est exactement la logique vue au jour 1 : *programmer, c'est créer des logiques claires et précises que la machine peut suivre.*

---

## 1. Le terrain : une grille de cases

L'écran du Snake n'est pas une surface continue : c'est une **grille**, comme une feuille de cahier à petits carreaux ou un plateau d'échecs.

Chaque case a une adresse, ses **coordonnées** : une colonne (`x`) et une ligne (`y`).

```
        x →   0   1   2   3   4   5
      y ↓   ┌───┬───┬───┬───┬───┬───┐
        0   │   │   │   │   │   │   │
            ├───┼───┼───┼───┼───┼───┤
        1   │   │ ■ │ ■ │ ■ │   │   │   ← le serpent
            ├───┼───┼───┼───┼───┼───┤
        2   │   │   │   │   │   │ ● │   ← la nourriture en (5, 2)
            ├───┼───┼───┼───┼───┼───┤
        3   │   │   │   │   │   │   │
            └───┴───┴───┴───┴───┴───┘
```

**Attention, deux pièges classiques :**
- En informatique, on commence presque toujours à compter à partir de **0**, pas de 1.
- L'axe `y` va **vers le bas** : la ligne 0 est tout en haut de l'écran. C'est l'inverse de ce qu'on apprend en maths.

---

## 2. Le serpent : une liste de cases

Comment l'ordinateur « se souvient » du serpent ? Tout simplement avec une **liste** des cases qu'il occupe, de la tête jusqu'à la queue :

```
serpent = [ (3, 1),  (2, 1),  (1, 1) ]
              tête    corps    queue
```

C'est ce qu'on appelle une **variable** : une boîte avec un nom (`serpent`) dans laquelle on range une information qui peut changer au cours du jeu.

Le jeu garde en mémoire quelques autres variables :

| Variable | Ce qu'elle contient | Exemple |
|---|---|---|
| `serpent` | La liste des cases du serpent | `[(3,1), (2,1), (1,1)]` |
| `direction` | Là où va le serpent | droite |
| `nourriture` | La case où se trouve la nourriture | `(5, 2)` |
| `score` | Le nombre de points | `0` |
| `perdu` | Est-ce que la partie est finie ? | `faux` |

L'ensemble de ces variables à un instant donné, c'est l'**état du jeu**. Tout le jeu consiste à modifier cet état, puis à l'afficher.

---

## 3. La boucle de jeu : le cœur du programme

Un jeu vidéo, c'est un **dessin animé qui réagit**. Comme au cinéma, l'illusion du mouvement vient d'une suite d'images affichées très vite.

Le programme répète donc sans arrêt les mêmes trois étapes. C'est la **boucle de jeu** (*game loop*) :

```
tant que la partie n'est pas perdue :
    1. LIRE      → quelle touche a été appuyée ?
    2. CALCULER  → déplacer le serpent, vérifier s'il mange, s'il se cogne
    3. AFFICHER  → effacer l'écran et tout redessiner
    attendre un court instant (par exemple 0,1 seconde)
```

Chaque tour de boucle s'appelle un **tick** (comme le tic-tac d'une horloge). Le temps d'attente règle la **vitesse du jeu** : plus on attend peu, plus le serpent va vite.

**L'idée la plus importante de la journée :** on sépare toujours le **calcul** (la logique, les règles) de l'**affichage** (le dessin). Le jeu « pense » d'abord, puis il « montre ».

---

## 4. Faire avancer le serpent

Voici l'astuce, à la fois simple et élégante. Pour faire avancer le serpent d'une case, on ne déplace **pas** chaque morceau un par un. On fait seulement deux choses :

1. **On ajoute une nouvelle tête** devant, dans la direction actuelle.
2. **On retire le dernier morceau** de la queue.

```
Avant :      [ (3,1), (2,1), (1,1) ]           ■ ■ ■ →

On ajoute une tête en (4,1) :
             [ (4,1), (3,1), (2,1), (1,1) ]    ■ ■ ■ ■

On retire la queue (1,1) :
Après :      [ (4,1), (3,1), (2,1) ]             ■ ■ ■ →
```

Visuellement, le serpent a avancé d'une case. Le corps « suit » la tête tout seul, sans aucun calcul supplémentaire.

### Calculer la nouvelle tête

Pour savoir où placer la nouvelle tête, on part de la tête actuelle et on se décale d'une case selon la direction :

| Direction | Changement de `x` | Changement de `y` |
|---|---|---|
| Droite → | `x + 1` | `y` |
| Gauche ← | `x - 1` | `y` |
| Haut ↑ | `x` | `y - 1` (car `y` va vers le bas !) |
| Bas ↓ | `x` | `y + 1` |

---

## 5. Diriger le serpent au clavier

Le programme **écoute** le clavier. Quand on appuie sur une flèche, il se produit un **événement**, et on change la variable `direction` :

```
quand une touche est appuyée :
    si c'est la flèche droite → direction = droite
    si c'est la flèche gauche → direction = gauche
    si c'est la flèche haut   → direction = haut
    si c'est la flèche bas    → direction = bas
```

On remarque que la touche **ne fait pas bouger** le serpent : elle change seulement sa direction. C'est la boucle de jeu qui le fait avancer, au prochain tick.

### Le bug du demi-tour

Si le serpent va vers la droite et qu'on appuie sur la flèche gauche, la nouvelle tête tombe… sur son propre cou. Résultat : on perd immédiatement, sans comprendre pourquoi.

La solution : **interdire le demi-tour**.

```
si on appuie sur gauche ET que la direction n'est pas droite :
    direction = gauche
```

C'est un très bon exemple de ce qu'est le travail de programmation : le jeu « marche », mais en le testant, on découvre un cas auquel on n'avait pas pensé, et on ajoute une règle pour le gérer.

---

## 6. Manger et grandir

À chaque tick, après avoir calculé la nouvelle tête, on vérifie :

```
si la nouvelle tête est sur la case de la nourriture :
    score = score + 1
    on NE retire PAS la queue           ← c'est ça qui fait grandir le serpent
    on place une nouvelle nourriture au hasard
sinon :
    on retire la queue, comme d'habitude
```

Toute la « croissance » du serpent tient dans cette seule différence : **quand il mange, on oublie simplement de retirer la queue**. Il gagne donc une case.

### Placer la nourriture au hasard

L'ordinateur sait tirer un nombre **aléatoire**. On tire une colonne et une ligne au hasard, entre 0 et la taille de la grille.

Petit piège : la nourriture peut tomber **sur le serpent**. Dans ce cas, on recommence le tirage jusqu'à trouver une case libre.

---

## 7. Perdre : les collisions

Une **collision**, c'est quand deux choses se retrouvent sur la même case. À chaque tick, on vérifie la nouvelle tête :

```
si la tête sort de la grille (x < 0, x ≥ largeur, y < 0 ou y ≥ hauteur) :
    perdu = vrai                        ← il a touché un mur

si la tête est sur une case déjà occupée par le serpent :
    perdu = vrai                        ← il s'est mordu la queue
```

Quand `perdu` devient vrai, la boucle de jeu s'arrête et on affiche « Game Over » avec le score.

**Variante :** au lieu de perdre contre un mur, on peut faire réapparaître le serpent de l'autre côté de l'écran, comme s'il traversait un tunnel. Il suffit de remplacer « perdu » par « on repart de l'autre bord ».

---

## Le jeu complet, en résumé

Voici toute la logique du Snake, écrite en français. C'est ce qu'on appelle du **pseudo-code** : ce n'est pas un vrai langage de programmation, mais une façon d'écrire l'algorithme pour bien le comprendre avant de le coder.

```
au début :
    serpent = 3 cases au milieu de la grille
    direction = droite
    score = 0
    placer une nourriture au hasard

tant que la partie n'est pas perdue :
    1. lire la flèche appuyée (sans autoriser le demi-tour)
    2. calculer la nouvelle tête selon la direction
    3. si la tête touche un mur ou le serpent → perdu
    4. ajouter la nouvelle tête au serpent
    5. si la tête est sur la nourriture :
           score + 1, nouvelle nourriture
       sinon :
           retirer la queue
    6. effacer l'écran et tout redessiner
    7. attendre un court instant

afficher « Game Over » et le score
```

Une vingtaine de lignes de logique, et on a un vrai jeu.

---

## Le vocabulaire du jour

| Mot | Ce que ça veut dire | Dans le Snake |
|---|---|---|
| **Variable** | Une boîte nommée qui contient une valeur qui peut changer | `score`, `direction` |
| **Liste** (ou *tableau*) | Une suite ordonnée de valeurs | Les cases du serpent |
| **Coordonnées** | L'adresse d'une case : colonne `x`, ligne `y` | `(4, 1)` |
| **Boucle** | Répéter des instructions | La boucle de jeu |
| **Condition** | « Si… alors… sinon… » | Si la tête touche la nourriture… |
| **Événement** | Quelque chose qui arrive et auquel le programme réagit | Une touche appuyée |
| **Aléatoire** | Un nombre tiré au hasard | La position de la nourriture |
| **État** | Toutes les variables du jeu à un instant donné | Serpent + direction + score… |
| **Bug** | Une erreur dans la logique du programme | Le demi-tour mortel |
| **Pseudo-code** | Un algorithme écrit en langage courant | Le résumé ci-dessus |

---

## Pour aller plus loin

Une fois le jeu de base terminé, on peut l'améliorer. Chaque idée est un petit défi de logique :

- **Accélérer** : réduire le temps d'attente à chaque fois que le serpent mange.
- **Meilleur score** : garder en mémoire le record, même après une partie perdue.
- **Obstacles** : ajouter des murs au milieu de la grille.
- **Bonus** : une nourriture spéciale, qui disparaît au bout de quelques secondes et rapporte plus de points.
- **Deux joueurs** : deux serpents sur la même grille, l'un aux flèches, l'autre avec Z, Q, S, D.
- **Pause** : la barre d'espace met le jeu en pause.

**Conseil :** on ajoute **une seule** amélioration à la fois, et on teste avant de passer à la suivante. Si quelque chose casse, on sait tout de suite d'où ça vient.

---

## Ce qu'il faut retenir

1. **Un gros problème se découpe en petits problèmes simples.**
2. **Un jeu, c'est une boucle** : lire, calculer, afficher, recommencer.
3. **Le serpent avance** en ajoutant une tête et en retirant la queue ; il **grandit** quand on ne retire pas la queue.
4. **Tester révèle des bugs** auxquels on n'avait pas pensé, comme le demi-tour : c'est normal, et c'est même le cœur du métier.
