# Calendrier maya 3D

**[Français](https://refaellevy.github.io/calendrier-maya-3d/) · [English](https://refaellevy.github.io/calendrier-maya-3d/en/) · [Español](https://refaellevy.github.io/calendrier-maya-3d/es/)**

*An interactive 3D Maya calendar: three nested stone wheels, 20 signs, 20 avatars and 13 tones, in both the traditional Maya count and Dreamspell.*

Un calendrier maya interactif, avec trois roues imbriquées en 3D : les 20 signes, leurs 20 avatars et les 13 tonalités. Il donne la lecture de chaque jour dans deux systèmes : le compte maya traditionnel et le Dreamspell.

## Ce qu'on y trouve

- **Accueil** : la roue, le dessin du jour et une lecture personnelle à partir de la date de naissance.
- **Le jour** : le détail du jour, le tableau des 260 jours avec la vague de 13 jours en cours, les jours à venir et un carnet.
- **Affinités** : le jour signe par signe, et la comparaison de deux dates de naissance.
- **Signes** : les signes, les nombres et les dessins anciens.
- **Savoir** : la pyramide de Kukulkán, comment lire les roues, et les sources.

La date de naissance et le carnet restent dans le navigateur. Les visites sont comptées par Cloudflare Web Analytics, sans cookies. Les avis envoyés depuis l'accueil sont anonymes et vont dans une base Supabase, où la page peut seulement ajouter, jamais lire.

## Lancer la page

Il n'y a rien à installer ni à compiler. Dans ce dossier :

```bash
python3 -m http.server 8765
```

Puis ouvrir <http://localhost:8765>. Une connexion Internet est nécessaire pour three.js et les polices.

Après une modification de `index.html`, refaire les versions anglaise et espagnole (Node 22) :

```bash
node --expose-internals langues/construire.js
```

Le script s’arrête si une phrase n’est pas traduite.

## Fichiers

- `index.html` : toute l'application (textes, styles, dessins et calculs).
- `langues/` : traductions (`en.json`, `es.json`) et script de construction. `index.html` est la source ; `en/` et `es/` sont générés, ne pas les modifier à la main.
- `photos/` : photos de Chichén Itzá, en deux tailles.
- `photos/anciens/` : figures anciennes relevées par Tozzer et Allen.

## Crédits

Technique : [three.js](https://threejs.org) r128 (licence MIT), polices Spicy Rice et Figtree (Google Fonts).

Les photos ont été redimensionnées. Elles gardent leur licence d'origine :

| Fichier | Auteur | Licence |
| --- | --- | --- |
| `vue.jpg` | [Daniel Schwen](https://commons.wikimedia.org/wiki/File:Chichen_Itza_3.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) |
| `nord.jpg` | [Lfyenrcnhan](https://commons.wikimedia.org/wiki/File:Chichen_Norte.JPG) | Domaine public |
| `equinoxe.jpg` | [ATSZ56](https://commons.wikimedia.org/wiki/File:ChichenItzaEquinox.jpg) | Domaine public |
| `drone.jpg` | [Dronepicr](https://commons.wikimedia.org/wiki/File:Chichen_Itza-16.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr) |
| `jaguar.jpg` | [Robert Nyman](https://commons.wikimedia.org/wiki/File:Chichen_Itza_Red_Jaguar_Throne.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.fr) |
| `maler.jpg` | [Teobert Maler](https://commons.wikimedia.org/wiki/File:Castillo_Maler.jpg) | Domaine public |

Figures anciennes : Alfred M. Tozzer et Glover M. Allen, [Animal Figures in the Maya Codices](https://www.gutenberg.org/ebooks/19042), 1910, domaine public. Images agrandies et nettoyées.

Les sources historiques et ethnographiques sont détaillées dans l'onglet « Savoir ».
