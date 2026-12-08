# Jour 3 — Le jeu de la vie

## Un « jeu » qui se joue tout seul

Le jeu de la vie a été inventé en 1970 par le mathématicien britannique **John Horton Conway**. Malgré son nom, ce n'est pas un jeu comme les autres :

- il n'y a **pas de joueur** ;
- il n'y a **ni gagnant ni perdant** ;
- on choisit seulement la situation de départ, puis **on regarde ce qui se passe**.

C'est une **simulation** : une grille de cellules qui naissent, survivent ou meurent en suivant quatre règles très simples. Et pourtant, à partir de ces règles minuscules, on voit apparaître des formes qui clignotent, qui se déplacent, qui se reproduisent… comme si elles étaient vivantes.

**Le lien avec le jour 1 :** on avait vu que l'informatique s'inspire du vivant. Le jeu de la vie fait le chemin inverse : il montre comment une machine qui suit des règles toutes bêtes peut **imiter la vie**.

---

## 1. Le terrain : une grille de cellules

Comme pour le Snake (jour 2), tout se passe sur une **grille**. Chaque case est une **cellule**, et chaque cellule n'a que deux états possibles :

| État | Affichage | En binaire |
|---|---|---|
| **Vivante** | ■ (case remplie) | `1` |
| **Morte** | · (case vide) | `0` |

On retrouve le **binaire** du jour 1 : courant ou pas courant, 1 ou 0, vivant ou mort.

### Les voisines

Chaque cellule a **8 voisines** : les cases qui la touchent, y compris en diagonale.

```
   ┌───┬───┬───┐
   │ ↖ │ ↑ │ ↗ │
   ├───┼───┼───┤
   │ ← │ ● │ → │      ● = la cellule
   ├───┼───┼───┤      les 8 flèches = ses voisines
   │ ↙ │ ↓ │ ↘ │
   └───┴───┴───┘
```

Tout le jeu repose sur une seule question : **combien de mes 8 voisines sont vivantes ?**

---

## 2. Les règles

Le temps avance par étapes, qu'on appelle des **générations**. À chaque génération, on regarde chaque cellule et ses voisines vivantes, et on applique ces règles :

| Situation | Nombre de voisines vivantes | Ce qui se passe | Image |
|---|---|---|---|
| Cellule **vivante** | 0 ou 1 | Elle **meurt** | De solitude |
| Cellule **vivante** | 2 ou 3 | Elle **survit** | Elle est bien entourée |
| Cellule **vivante** | 4 ou plus | Elle **meurt** | D'étouffement, de surpopulation |
| Cellule **morte** | exactement 3 | Elle **naît** | Une naissance |
| Cellule **morte** | autre chose | Elle **reste morte** | Rien ne se passe |

On peut tout résumer en deux phrases :

> **Une cellule vivante survit si elle a 2 ou 3 voisines vivantes.**
> **Une cellule morte naît si elle a exactement 3 voisines vivantes.**

Dans tous les autres cas, la cellule est morte à la génération suivante. C'est tout. Il n'y a aucune autre règle.

---

## 3. Un exemple pas à pas : le clignotant

Prenons trois cellules vivantes alignées à l'horizontale :

```
Génération 0
· · · · ·
· · · · ·
· ■ ■ ■ ·
· · · · ·
· · · · ·
```

Pour chaque case, on compte ses voisines vivantes :

```
Nombre de voisines vivantes
0 0 0 0 0
1 2 3 2 1
1 1 2 1 1
1 2 3 2 1
0 0 0 0 0
```

On applique les règles :
- La cellule du **milieu** est vivante et a **2** voisines → elle **survit**.
- Les deux cellules des **bouts** sont vivantes mais n'ont qu'**1** voisine → elles **meurent**.
- Les cases **juste au-dessus et juste au-dessous** du milieu sont mortes et ont **3** voisines → elles **naissent**.
- Toutes les autres restent mortes.

```
Génération 1
· · · · ·
· · ■ · ·
· · ■ · ·
· · ■ · ·
· · · · ·
```

La barre est devenue verticale. Et si on recommence le calcul, elle redevient horizontale, puis verticale, puis horizontale… à l'infini. Cette forme s'appelle le **clignotant** (*blinker*).

**Exercice :** sur une feuille à carreaux, refaire ce calcul à la main pour vérifier qu'on retombe bien sur la barre horizontale à la génération 2.

---

## 4. Les grandes familles de formes

En testant différents départs, on découvre que les formes se rangent en quelques familles.

### Les formes stables

Elles ne bougent plus jamais. La plus simple est le **bloc** : chaque cellule a exactement 3 voisines, donc toutes survivent, et aucune case vide autour n'en a exactement 3.

```
· · · ·
· ■ ■ ·
· ■ ■ ·
· · · ·
```

### Les oscillateurs

Elles reviennent à leur forme de départ après quelques générations, comme le **clignotant** vu plus haut (il se répète toutes les 2 générations).

### Les vaisseaux

Ce sont les plus surprenants : des formes qui **se déplacent** sur la grille. Le plus célèbre est le **planeur** (*glider*) :

```
· ■ ·
· · ■
■ ■ ■
```

Toutes les 4 générations, il retrouve sa forme de départ… mais décalée d'une case en diagonale. Il traverse ainsi toute la grille, tout seul.

**Pourtant, aucune règle ne dit « avance » !** Les cellules ne bougent jamais : elles ne font que naître et mourir sur place. Le mouvement est une illusion qui **émerge** de l'ensemble, comme une « ola » dans un stade : personne ne se déplace, et pourtant la vague fait le tour.

### Les formes chaotiques

Beaucoup de départs pris au hasard s'agitent dans tous les sens pendant des centaines de générations, avant de finir en un mélange de formes stables et d'oscillateurs. Il est souvent **impossible de prévoir** comment une forme va évoluer sans faire le calcul jusqu'au bout.

---

## 5. Comment le programmer

### Ranger la grille en mémoire

Au jour 2, le serpent était une **liste** de cases. Ici, on a besoin de toute la grille : on utilise une **liste de lignes**, où chaque ligne est elle-même une liste de 0 et de 1. C'est un **tableau à deux dimensions**.

```
grille = [
    [0, 0, 0, 0, 0],    ← ligne 0
    [0, 0, 0, 0, 0],    ← ligne 1
    [0, 1, 1, 1, 0],    ← ligne 2 : le clignotant
    [0, 0, 0, 0, 0],    ← ligne 3
    [0, 0, 0, 0, 0],    ← ligne 4
]
```

Pour lire une cellule, on donne sa ligne puis sa colonne : `grille[2][1]` vaut `1` (ligne 2, colonne 1).

### Compter les voisines

Pour une cellule en ligne `y` et colonne `x`, on regarde les 9 cases du carré autour d'elle, **sauf elle-même** :

```
compter_voisines(y, x) :
    total = 0
    pour dy allant de -1 à 1 :
        pour dx allant de -1 à 1 :
            si dx = 0 et dy = 0 :
                on passe (c'est la cellule elle-même)
            sinon si la case (y + dy, x + dx) est dans la grille :
                total = total + grille[y + dy][x + dx]
    renvoyer total
```

L'astuce : comme une cellule vivante vaut `1` et une morte vaut `0`, **additionner les cases revient à compter les vivantes**.

On remarque aussi les **deux boucles imbriquées** : une boucle à l'intérieur d'une autre. C'est la façon classique de parcourir une grille, case par case.

### Le piège principal : il faut DEUX grilles

C'est l'erreur que presque tout le monde fait la première fois.

Si on modifie les cellules **directement dans la grille** pendant qu'on la parcourt, une cellule qui vient de naître va être comptée comme voisine par la cellule d'à côté… alors qu'elle n'existait pas encore à cette génération. Les règles sont faussées, et le clignotant, par exemple, ne clignote plus.

**La solution :** toutes les cellules doivent changer **en même temps**. Pour ça, on garde l'ancienne grille intacte et on écrit les résultats dans une **nouvelle grille** :

```
nouvelle_grille = une grille vide de la même taille

pour chaque ligne y :
    pour chaque colonne x :
        n = compter_voisines(y, x)          ← on lit toujours l'ANCIENNE grille
        si la cellule est vivante et n vaut 2 ou 3 :
            nouvelle_grille[y][x] = 1       ← elle survit
        sinon si la cellule est morte et n vaut 3 :
            nouvelle_grille[y][x] = 1       ← elle naît
        sinon :
            nouvelle_grille[y][x] = 0       ← elle meurt ou reste morte

grille = nouvelle_grille                     ← on passe à la génération suivante
```

C'est comme une photo : on regarde la photo de la génération actuelle pour dessiner la suivante, sans jamais gribouiller sur la photo.

### Et les bords ?

Une cellule au bord de la grille a moins de 8 voisines. Deux solutions :

| Solution | Comment ça marche | Effet |
|---|---|---|
| **Bords morts** | Tout ce qui est hors de la grille compte comme mort | Les planeurs « s'écrasent » contre les bords |
| **Monde en boucle** (*tore*) | Le bord droit touche le bord gauche, le haut touche le bas | Un planeur qui sort à droite revient à gauche, comme le tunnel du Snake |

### La boucle principale

On retrouve la même structure que le Snake, en plus simple (il n'y a pas de joueur à écouter) :

```
au début :
    remplir la grille (à la main, avec une forme connue, ou au hasard)

répéter :
    1. CALCULER → la génération suivante (avec deux grilles)
    2. AFFICHER → dessiner les cellules vivantes
    attendre un court instant
```

---

## 6. Pourquoi c'est si important ?

Le jeu de la vie a l'air d'un amusement de mathématicien, mais il a marqué l'histoire de l'informatique et des sciences.

- **L'émergence :** des règles simples, appliquées localement (chaque cellule ne voit que ses 8 voisines), peuvent produire des comportements complexes à grande échelle. On retrouve ce phénomène partout dans la nature : les vols d'étourneaux, les fourmilières, les embouteillages, les motifs sur le pelage des animaux.
- **Les automates cellulaires :** le jeu de la vie est l'exemple le plus connu de cette famille de modèles, utilisés aujourd'hui pour simuler la propagation d'un feu de forêt, d'une épidémie, la croissance de cristaux ou de villes.
- **Un ordinateur dans un ordinateur :** on a démontré qu'avec les bonnes formes de départ, on peut construire dans le jeu de la vie des portes logiques (celles du jour 1 !), de la mémoire, et même un ordinateur complet. Avec seulement quatre règles, ce jeu peut en théorie calculer **tout ce que n'importe quel ordinateur sait calculer**.
- **L'imprévisibilité :** connaître parfaitement les règles ne suffit pas pour prévoir l'avenir. Pour savoir ce que deviendra une forme, il faut souvent faire le calcul génération après génération. C'est une belle leçon sur les limites de la prédiction.

---

## Le vocabulaire du jour

| Mot | Ce que ça veut dire |
|---|---|
| **Cellule** | Une case de la grille, vivante (1) ou morte (0) |
| **Voisines** | Les 8 cases qui touchent une cellule, diagonales comprises |
| **Génération** | Une étape de la simulation ; toutes les cellules changent en même temps |
| **Simulation** | Un programme qui imite l'évolution d'un système au fil du temps |
| **Automate cellulaire** | Une grille de cellules qui évoluent selon des règles basées sur leurs voisines |
| **Tableau à deux dimensions** | Une liste de listes, pour ranger une grille en mémoire |
| **Boucles imbriquées** | Une boucle à l'intérieur d'une autre, pour parcourir lignes et colonnes |
| **Émergence** | Un comportement d'ensemble qu'aucune règle ne décrit directement |
| **Oscillateur** | Une forme qui revient à son état de départ après quelques générations |
| **Vaisseau** | Une forme qui se déplace, comme le planeur |

---

## Pour aller plus loin

### Expériences à tester

- **Le départ au hasard :** remplir la grille au hasard (environ une case sur quatre vivante) et observer ce qui reste au bout de quelques centaines de générations.
- **Le R-pentomino :** une forme de seulement 5 cellules, qui s'agite pendant plus de 1 000 générations avant de se calmer.
  ```
  · ■ ■
  ■ ■ ·
  · ■ ·
  ```
- **Le canon à planeurs :** une forme découverte en 1970 par Bill Gosper, qui fabrique un nouveau planeur toutes les 30 générations, à l'infini. Il est trop grand pour être dessiné ici, mais on le trouve facilement en cherchant « Gosper glider gun ».

### Améliorations du programme

- **Dessiner à la souris :** cliquer sur une case pour la rendre vivante ou morte.
- **Boutons** : Lecture, Pause, Une génération à la fois, Effacer.
- **Compteur de générations** et de cellules vivantes.
- **Couleurs** : colorer les cellules selon leur âge (depuis combien de générations elles sont vivantes).
- **Changer les règles :** par exemple, faire naître une cellule avec 3 **ou 6** voisines. Cette variante s'appelle *HighLife*, et elle contient une forme qui se copie elle-même.

### Ressources

- [LifeWiki](https://conwaylife.com/wiki/) : l'encyclopédie de toutes les formes connues (en anglais), avec des animations.
- [Play Game of Life](https://playgameoflife.com/) : un simulateur en ligne pour dessiner ses propres formes et les regarder évoluer.

---

## Ce qu'il faut retenir

1. **Quatre règles simples** suffisent : une cellule vivante survit avec 2 ou 3 voisines, une cellule morte naît avec exactement 3.
2. **Toutes les cellules changent en même temps** : en programmation, on calcule la génération suivante dans une **nouvelle grille**.
3. **Des règles simples peuvent créer des comportements complexes** : c'est l'**émergence**, et on la retrouve partout dans la nature.
4. **Le Snake et le jeu de la vie partagent la même structure** : une grille, un état, et une boucle qui calcule puis affiche.
