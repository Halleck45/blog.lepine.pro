---
layout: post
type: post
title: "Votre premier réseau de neurones, pour les devs qui ont peur des maths"
excerpt: "Vous êtes développeur et les réseaux de neurones vous intimident ? Cette page part de trois lignes de Python et arrive à un réseau qui lit les chiffres que vous dessinez. Pas de dérivée, rien à installer : tout le code s'exécute dans votre navigateur."
description: "Les réseaux de neurones expliqués aux développeurs qui ont peur des maths : du premier neurone à la reconnaissance de chiffres manuscrits, avec du Python qui s'exécute dans le navigateur."
date: 2026-12-02
status: publish
published: true
language: fr
en_permalink: /en/your-first-neural-network/
categories: [tech, IA]
tags: [ia, réseaux de neurones, python, tutoriel, machine learning, deep learning]
no_toc: false
---

<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preload" href="/assets/data/digits-net.json" as="fetch" crossorigin>
<link rel="stylesheet" href="/assets/css/nn-lab.css?{{ site.time | date: '%s' }}">
<script src="/assets/js/nn-lab.js?{{ site.time | date: '%s' }}" defer></script>

Jour 1 d'une série pour les développeurs qui débutent en IA
{: .nn-kicker}

Dessinez un chiffre dans le cadre noir, à la souris ou au doigt.
{: .nn-lead}

<div data-nn="draw" data-weights="/assets/data/digits-net.json" data-title="Dessinez un chiffre, le réseau vous dit lequel"></div>

Le programme qui vient de lire votre chiffre est un réseau de neurones d'une trentaine de lignes de Python. <span class="fluo">Cette page vous explique comment faire la même chose</span>, même si vous n'avez aucune notion en intelligence artificielle ou en machine learning.

<aside class="nn-why" markdown="1">
Pourquoi cet article
{: .nn-why-kicker}

Il y a un an et demi, je ne savais même pas que c'était possible : écrire soi-même un réseau de neurones quand on est développeur, et pas mathématicien ou Data Scientist. **En fait, c'est jouable.** Et ça ne fait pas si peur, à condition de prendre le temps de mettre les mains dans le cambouis. Je ne suis pas du tout un expert du sujet : j'ai écrit cet article pour aider les développeurs qui, comme moi, partent de zéro. **Cette page est faite pour vous aider à y voir plus clair.** **Elle s'adresse aux développeuses et aux développeurs qui prennent peur quand ils entendent parler d'IA, ou qui y voient quelque chose d'un peu mystique et mystérieux.**
</aside>

**Créer un réseau de neurones semble inatteignable.** Les explications que l'on trouve commencent presque toutes par des dérivées partielles et des produits de matrices. C'est dommage, parce que le sujet devient abordable dès qu'on le prend par la pratique. **Les développeurs ne sont pas plus bêtes que les autres**, et après tout, un réseau de neurones, ça se développe avec du code.

Partons donc d'un bout de code source. On va commencer par un programme de trois lignes, qu'un développeur comprend en le lisant, et on va le faire grossir tranquillement ensemble jusqu'à retrouver celui du cadre noir avec le chiffre à écrire. **Savoir lire un `if` et une boucle `for` suffit pour suivre.** 

Dans ce billet, on va tout écrire à la main. Dans la vraie vie on utilise des bibliothèques spécialisées, mais ça on y revient en bas, une fois qu'on aura explicité un peu les choses.

Un mot revient dans tout l'article : "bouton". Le réseau du cadre noir contient 2 410 nombres, et je les appelle des boutons, comme ceux d'une table de mixage : on en tourne un, et la réponse du programme change un peu. <span class="fluo">Un réseau de neurones est un ensemble de boutons, avec un programme qui les règle lui-même à partir d'exemples.</span> À la fin de chaque étape, un encadré jaune indiquera combien de boutons nous avons, et comment ils sont réglés.


<span><strong>On va ajouter, ensemble, des boutons sur une table de mixage, et trouver un moyen de bien les régler.</strong></span>
{: .nn-thread}

<figure class="nn-figure nn-desk">
<svg viewBox="0 0 700 250" role="img" aria-label="Une table de mixage : un dessin entre à gauche, passe par des rangées de boutons, et une réponse sort à droite. Un bouton tourne, et la confiance de la réponse change.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#8a93a6">
    <rect x="30" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="69" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="82" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="95" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="108" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="56" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="82" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="95" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="108" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="56" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="69" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="82" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="95" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="108" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/>
    <text x="81" y="186" text-anchor="middle">votre dessin</text>
    <path d="M148 111 H196" stroke="#fff" stroke-width="2" opacity="0.6"/><path d="M190 105 l8 6 -8 6" fill="none" stroke="#fff" stroke-width="2" opacity="0.6"/>
    <rect x="204" y="28" width="344" height="168" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)"/>
    <circle cx="232" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="232" y1="62" x2="222.7" y2="58.3" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="268" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="268" y1="62" x2="270.0" y2="52.2" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="304" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="304" y1="62" x2="298.4" y2="53.7" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="340" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="340" y1="62" x2="344.5" y2="53.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="376" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="376" y1="62" x2="381.4" y2="53.6" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="412" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="412" y1="62" x2="402.8" y2="65.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="448" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="448" y1="62" x2="440.0" y2="68.0" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="484" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="484" y1="62" x2="494.0" y2="61.6" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="520" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="520" y1="62" x2="511.1" y2="57.4" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="232" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="232" y1="114" x2="222.7" y2="110.4" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="268" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="268" y1="114" x2="275.8" y2="120.3" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="304" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="304" y1="114" x2="302.7" y2="104.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="340" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="340" y1="114" x2="350.0" y2="113.6" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="376" cy="114" r="15" fill="#1d2230" stroke="#ffb020" stroke-width="2"/><g class="nn-knob-turn" style="transform-origin:376px 114px"><line x1="376" y1="114" x2="376" y2="103" stroke="#ffb020" stroke-width="3" stroke-linecap="round"/></g><circle cx="412" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="412" y1="114" x2="417.9" y2="105.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="448" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="448" y1="114" x2="438.0" y2="114.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="484" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="484" y1="114" x2="489.7" y2="105.8" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="520" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="520" y1="114" x2="530.0" y2="115.0" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="232" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="232" y1="166" x2="233.0" y2="156.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="268" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="268" y1="166" x2="276.9" y2="161.4" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="304" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="304" y1="166" x2="311.0" y2="158.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="340" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="340" y1="166" x2="330.8" y2="170.0" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="376" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="376" y1="166" x2="385.2" y2="162.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="412" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="412" y1="166" x2="416.0" y2="156.8" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="448" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="448" y1="166" x2="440.2" y2="159.8" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="484" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="484" y1="166" x2="475.5" y2="171.3" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="520" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="520" y1="166" x2="530.0" y2="166.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    <text x="376" y="222" text-anchor="middle">2 410 boutons</text>
    <path d="M556 111 H596" stroke="#fff" stroke-width="2" opacity="0.6"/><path d="M590 105 l8 6 -8 6" fill="none" stroke="#fff" stroke-width="2" opacity="0.6"/>
    <text x="648" y="118" text-anchor="middle" font-size="64" font-weight="700" fill="#ffb020">3</text>
    <rect x="610" y="140" width="76" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
    <rect class="nn-desk-meter" x="610" y="140" width="76" height="8" rx="4" fill="#ffb020"/>
    <text x="648" y="170" text-anchor="middle">confiance</text>
  </g>
</svg>
<figcaption>On tourne un bouton, la réponse change un peu.</figcaption>
</figure>

## Un neurone, c'est trois boutons

On écrit un neurone en trois lignes de Python, puis on règle ses trois nombres à la main.
{: .nn-sub}

Un chiffre dessiné contient 64 pixels, et je ne sais pas tracer un graphique à 64 dimensions. On va donc démarrer avec un problème plus simple : savoir si un mail est un spam (et on va prendre deux nombres pour le représenter).

**Un spam se reconnaît souvent à deux signes** : 

1. il est truffé de liens, 
2. il y a plein de MAJUSCULES.
{: .nn-steps .nn-cases}

C'est caricatural, un vrai filtre regarde bien d'autres choses, mais deux nombres suffisent pour comprendre et ils tiennent sur un graphique. J'ai donc imaginé vingt mails. Pour chacun, j'ai compté les liens et les mots écrits en majuscules, puis j'ai noté si c'était un spam.

Si je vous demandais d'écrire le filtre, vous commenceriez probablement par ceci :

```python
def is_spam(nb_links, nb_caps):
    return nb_links > 6 and nb_caps > 4
```

On a tous écrit ce genre de fonction. On choisit le 6 et le 4 à l'œil, après avoir regardé quelques mails, et on les retouche le jour où un spam passe au travers.

**Un neurone fait le même travail, sauf qu'il trouve ses nombres tout seul.** Son calcul est plus simple que votre `if`. Il tient en quatre gestes :

1. Il multiplie le nombre de liens par un premier nombre, **`w1`**.
2. Il multiplie le nombre de majuscules par un deuxième, **`w2`**.
3. Il additionne les deux résultats et ajoute un troisième nombre, **`bias`**, le même pour tous les mails.
4. Il regarde si le total dépasse zéro.
{: .nn-steps}

Au-dessus de zéro il répond 1, « c'est un spam ». Sinon il répond 0.

Ce troisième nombre s'appelle le **biais**, et <span class="fluo">il règle la méfiance du neurone</span>. S'il vaut −6, chaque mail part avec six points de retard, et il lui faut beaucoup de liens et de majuscules pour remonter au-dessus de zéro. S'il valait zéro, un seul lien suffirait à crier au spam.

Écrivons ça en Python. Il manque deux morceaux à la fonction ci-dessous, et c'est à vous de les compléter. Une question vous guide pour chacun, et si vous vous trompez ce n'est pas grave, on vous explique pourquoi. Le code s'exécute dans la page, dès qu'il est complet.

<div class="nn-py" data-id="neuron" data-title="Un neurone complet"><textarea>
def neuron(nb_links, nb_caps, w1, w2, bias):
    # w1 : le poids des liens. w2 : le poids des majuscules.
    # bias : le retard (ou l'avance) que prend chaque mail au départ.
    score = nb_links * «w1|w2~w2 est le poids des majuscules. Les liens ont le leur.|bias~Le biais ne multiplie rien, il s'ajoute à la fin.|?Le nombre de liens est multiplié par son propre poids. Lequel des trois est-ce ?» + nb_caps * «w2|w1~w1 est déjà pris par les liens.|nb_links~On multiplie une entrée par un poids, pas par l'autre entrée.|?Même chose pour les majuscules : par quel poids les multiplie-t-on ?» + bias
    return 1 if score > 0 else 0

# Un mail avec 8 liens et 9 mots en majuscules
print(neuron(8, 9, w1=0.5, w2=0.5, bias=-6))

# Un mail avec 2 liens et 1 seul mot en majuscules
print(neuron(2, 1, w1=0.5, w2=0.5, bias=-6))
</textarea></div>

Il affiche 1 pour le premier mail (« spam »), et 0 pour le second. <span class="fluo">Cette fonction de trois lignes est un neurone complet.</span> Le schéma ci-dessous refait le calcul pour le premier mail.

<figure class="nn-figure">
<svg viewBox="0 0 680 210" role="img" aria-label="Schéma du neurone : les 8 liens sont multipliés par 0.5, les 9 mots en majuscules par 0.5, on ajoute le biais de moins 6, le total vaut 2.5, il dépasse zéro donc la sortie vaut 1.">
  <g font-family="Poppins, sans-serif" font-size="13" fill="#f2f4f8">
    <rect x="10" y="30" width="150" height="54" rx="14" fill="none" stroke="rgba(255,255,255,0.25)"/>
    <text x="85" y="52" text-anchor="middle" fill="#8a93a6" font-size="11">liens</text>
    <text x="85" y="73" text-anchor="middle" font-weight="700" font-size="17">8</text>
    <rect x="10" y="126" width="150" height="54" rx="14" fill="none" stroke="rgba(255,255,255,0.25)"/>
    <text x="85" y="148" text-anchor="middle" fill="#8a93a6" font-size="11">majuscules</text>
    <text x="85" y="169" text-anchor="middle" font-weight="700" font-size="17">9</text>
    <path d="M160 57 L298 96" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/>
    <path d="M160 153 L298 114" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/>
    <text x="224" y="60" text-anchor="middle" font-weight="600">× 0.5</text>
    <text x="224" y="160" text-anchor="middle" font-weight="600">× 0.5</text>
    <circle cx="350" cy="105" r="52" fill="rgba(255,255,255,0.04)" stroke="#fff" stroke-width="1.5"/>
    <text x="350" y="90" text-anchor="middle" fill="#8a93a6" font-size="11">4 + 4.5</text>
    <text x="350" y="109" text-anchor="middle" fill="#8a93a6" font-size="11">biais − 6</text>
    <text x="350" y="132" text-anchor="middle" font-weight="700" font-size="17">2.5</text>
    <path d="M402 105 L452 105" stroke="#fff" stroke-width="2" opacity="0.7"/>
    <rect x="452" y="80" width="92" height="50" rx="25" fill="#fff"/>
    <text x="498" y="110" text-anchor="middle" fill="#0b0d12" font-weight="700">&gt; 0 ?</text>
    <path d="M544 105 L584 105" stroke="#fff" stroke-width="2" opacity="0.7"/>
    <text x="627" y="88" text-anchor="middle" fill="#8a93a6" font-size="11">sortie</text>
    <text x="627" y="128" text-anchor="middle" font-weight="700" font-size="40" fill="#ffb020">1</text>
  </g>
</svg>
<figcaption>Le premier mail, suivi à la main.</figcaption>
</figure>

Les deux multiplicateurs, `w1` et `w2`, on les appelle des **poids**. Plus un poids est élevé, plus son entrée compte dans la décision. Le biais, lui, fixe le seuil : avec −6, il faut que le reste du calcul dépasse 6 pour que le neurone réponde 1. Essayez : remplacez −6 par −10 dans le bloc et relancez, la première réponse passe à 0.

**Ces deux poids et ce biais sont nos trois boutons.** Avec 0.5, 0.5 et −6, le neurone a bien répondu pour deux mails. Mais on en a vingt, et un bon réglage doit bien répondre pour tous.

On va d'abord les régler à la main, pour bien voir ce que la machine devra faire ensuite. Sur le graphique, chaque point est un mail : les losanges orange sont des spams, les ronds bleus n'en sont pas, et la zone orangée couvre les mails que le neurone classe en spam. <span class="fluo">Le but est d'avoir tous les losanges dans la zone orangée, et tous les ronds en dehors.</span> Au départ le neurone ne regarde que les liens et se trompe sur cinq mails. Il n'y a pas une seule bonne réponse, plusieurs réglages donnent vingt sur vingt.

<div data-nn="manual" data-title="À vous : réglez les trois boutons pour que seuls les spams tombent dans la zone orangée"></div>

Vous avez sans doute fait comme tout le monde : déplacer un curseur, regarder le score, et continuer dans le même sens tant qu'il monte. Au passage, on voit que **les deux poids font pivoter la frontière et que le biais la déplace** sans changer son inclinaison. Entraîner un réseau, c'est automatiser ce geste.

<span><strong>Vous venez de régler 3 boutons à la main.</strong> Il en faudra 2 410 pour lire un chiffre, et des milliards pour un ChatGPT. Régler autant de boutons, c'est ce qui demande tant de puissance de calcul.
<br /><br />Finalement, c'est assez bête un réseau de neurones : il s'agit de séparer des points dans un espace, en ajustant des boutons pour que les bons points se retrouvent d'un côté et les mauvais de l'autre.
</span>
{: .nn-thread}

## Le neurone apprend à se régler tout seul

On montre les mails au neurone un par un, et on corrige ses trois boutons chaque fois qu'il se trompe.
{: .nn-sub}

Le problème, c'est qu'un programme ne sait pas « regarder le score ». Il lui faut une règle mécanique. 

Celle qu'on va utiliser a presque soixante-dix ans, et elle est toute bête : <span class="fluo">on montre un mail au neurone, on compare sa réponse à la réalité</span>, et il y a trois cas possibles :

1. **Soit** sa réponse est juste, et on ne change rien.
2. **Soit** il a laissé passer un spam : son total était trop bas, donc on augmente légèrement les trois boutons.
3. **Soit** il a pris un mail normal pour un spam : son total était trop haut, donc on les diminue légèrement.
{: .nn-steps .nn-cases}

« Légèrement », ça veut dire quoi ? Ici, **chaque poids bouge d'un dixième de la valeur de son entrée**. Un mail à dix liens a pesé dix fois plus dans le total qu'un mail à un seul lien, donc son poids est corrigé dix fois plus. Et une entrée qui valait zéro n'a pas pu contribuer à l'erreur : son poids ne bouge pas.

Cliquez deux ou trois fois sur « Erreur suivante » pour voir une correction de près : le neurone saute au prochain mail sur lequel il se trompe, et la frontière bouge. Le bouton « Entraîner » fait ensuite le reste tout seul.

<div data-nn="training" data-title="La machine règle les trois boutons toute seule"></div>

Montrer les vingt mails une fois ne suffit pas. Quand on arrive au bout de la liste, on recommence au premier mail, et chaque tour complet s'appelle une **passe**. Il en faut onze pour que le neurone ne se trompe plus. Et le nombre d'erreurs ne baisse pas tranquillement : 13, 7, 7, 7, 6, 7, 9… C'est normal, une correction faite pour un mail en dérègle parfois un autre.

Passons au code : on va refaire le même entraînement en Python. On commence par les données, et par un neurone dont les trois boutons valent zéro.

<div class="nn-py" data-id="data" data-title="Vingt mails, et un neurone qui ne sait encore rien"><textarea>
# (liens, mots en majuscules, spam ?)
mails = [
    (7, 10, 1), (8, 8, 1), (8, 10, 1), (4, 10, 1), (10, 4, 1),
    (2, 3, 0), (9, 10, 1), (5, 0, 0), (3, 4, 0), (9, 5, 1),
    (10, 7, 1), (1, 0, 0), (5, 3, 0), (6, 2, 0), (10, 9, 1),
    (10, 0, 0), (10, 5, 1), (1, 1, 0), (7, 1, 0), (5, 6, 1),
]

w1, w2, bias = 0.0, 0.0, 0.0

errors = 0
for nb_links, nb_caps, spam in mails:
    if neuron(nb_links, nb_caps, w1, w2, bias) != spam:
        errors += 1
print(errors, "erreurs sur", len(mails))
</textarea></div>

Onze erreurs. C'est logique : on a mis 0.0 comme valeur à tous les boutons. Donc le neurone répond 0 à tout (et onze mails sur vingt sont des spams, donc il a bon sur les non-spams).

Maintenant, passons à la boucle d'entraînement. Il y a en fait deux boucles `for` l'une dans l'autre. Celle de l'intérieur montre les vingt mails un par un, c'est une passe. Celle de l'extérieur, `for epoch in range(1, 51)`, recommence cette passe jusqu'à cinquante fois, et on en sort dès qu'une passe se termine sans erreur. La variable s'appelle `epoch` parce que c'est le mot anglais pour une passe, celui que vous croiserez dans toutes les docs.

Les trois cas de tout à l'heure tiennent dans une simple soustraction : `error` vaut 0 quand la réponse est juste, 1 quand le neurone a laissé passer un spam et −1 quand il a donné une fausse alerte.

C'est encore à vous de compléter les trois lignes qui corrigent les boutons. <span class="fluo">Elles suivent toutes la même formule, `bouton += step * erreur * entrée`.</span> Une fois le code complet, cliquez sur « Expliquer ligne par ligne » et on le parcourt ensemble.

<div class="nn-py" data-id="train" data-title="L'entraînement : corriger les boutons à chaque erreur"><textarea>
w1, w2, bias = 0.0, 0.0, 0.0
step = 0.1

for epoch in range(1, 51):
    errors = 0
    for nb_links, nb_caps, spam in mails:
        error = spam - neuron(nb_links, nb_caps, w1, w2, bias)
        w1 += step * error * «nb_links|nb_caps~nb_caps est l'entrée de w2. Chaque poids se corrige avec sa propre entrée.|bias~Le biais n'est pas une entrée du neurone.|?w1 est le poids des liens. On le corrige en proportion de son entrée. Laquelle est-ce ?»
        w2 += step * error * «nb_caps|nb_links~nb_links a déjà servi pour w1. Ici on corrige le poids des majuscules.|w2~On multiplie par l'entrée, pas par le poids lui-même.|?Même question pour w2, le poids des majuscules : quelle est son entrée ?»
        bias += step * «error|error * bias~Le biais n'a pas d'entrée. Il bouge de l'erreur, sans rien d'autre.|spam~spam est la bonne réponse. Ce qui compte, c'est l'écart avec la réponse du neurone.|?Le biais n'a pas d'entrée. De combien le fait-on bouger, à step près ?»
        errors += abs(error)
    print("Passe", epoch, ":", errors, "erreurs")
    if errors == 0:
        break

print("w1 =", round(w1, 2), " w2 =", round(w2, 2), " bias =", round(bias, 2))
</textarea><ol class="nn-walk" hidden><li data-from="w1, w2, bias = 0.0" data-to="step = 0.1">Les trois boutons partent de zéro. <code>step</code> fixe la taille des corrections.</li><li data-from="for epoch">Une passe, c'est les vingt mails montrés une fois. On s'en autorise cinquante au maximum.</li><li data-from="for nb_links, nb_caps, spam">On prend les mails un par un.</li><li data-from="error = spam">Le neurone répond, et on compare avec la réalité. <code>error</code> vaut 0 s'il a bon, 1 s'il a laissé passer un spam, −1 pour une fausse alerte.</li><li data-from="w1 += " data-to="bias += ">La correction. Chaque bouton bouge dans le sens de l'erreur, et chaque poids en proportion de son entrée. Si <code>error</code> vaut 0, rien ne bouge.</li><li data-from="errors += abs">On compte les erreurs de la passe.</li><li data-from="if errors == 0" data-to="break">Une passe entière sans erreur : le neurone est réglé, on s'arrête.</li></ol></div>

<div data-nn="result" data-cell="train"></div>

Ce programme a un nom, le **perceptron**, et il date de la fin des années 1950 (on le doit à Frank Rosenblatt). Les docs ont aussi un mot anglais pour la variable `step` : le *learning rate*.

Pour comprendre à quoi sert une ligne, le plus simple est de la supprimer et de voir ce qui casse. On va faire deux essais.

D'abord, supprimez `bias += step * error` et relancez. L'entraînement fait ses cinquante passes et n'y arrive pas. Sans biais, la frontière est obligée de passer par le coin en bas à gauche du graphique, et elle ne peut que pivoter autour de ce point.

Ensuite, remettez la ligne, remontez d'un bloc et remplacez `(1, 1, 0)` par `(1, 1, 1)`. Vous venez de dire au neurone qu'un mail presque sans lien ni majuscule est un spam. Relancez l'entraînement : cinquante passes à nouveau, et toujours rien. **Un seul exemple mal étiqueté sur vingt suffit à tout bloquer.** <span class="fluo">On dit qu'un entraînement *converge* quand ses boutons finissent par se stabiliser sur un réglage qui marche.</span> Ici, ça ne converge plus : les boutons continuent de bouger à chaque passe sans jamais se poser. C'est pour ça qu'avec des données réelles, on passe plus de temps à nettoyer les exemples qu'à écrire le code. Pensez à cliquer sur Restaurer avant de continuer.

Avec les données d'origine, l'entraînement s'arrête sur 0.1, 0.6 et −2.8. Vous vous souvenez de `neuron`, la fonction de trois lignes du début ? Elle n'a pas bougé, on lui passe juste ces trois valeurs à la place de 0.5, 0.5 et −6. **Quand on parle d'un modèle, on ne parle de rien d'autre : cette fonction, et les trois nombres que l'entraînement a trouvés.** Au passage, le poids des majuscules est six fois plus élevé que celui des liens, alors que rien dans le code ne le lui suggère. N'en tirons pas de conclusion pour autant : plusieurs droites séparent ces vingt points, et le neurone a gardé la première qui marchait.

On peut maintenant lui montrer des mails qu'il n'a jamais vus.

<div class="nn-py" data-id="predict" data-title="Le neurone entraîné répond pour des mails inconnus"><textarea>
# Quelques liens, des majuscules partout
print(neuron(6, 9, w1, w2, bias))

# Plein de liens, presque aucune majuscule
print(neuron(9, 1, w1, w2, bias))
</textarea></div>

<span><strong>Toujours 3 boutons, mais cette fois la machine les a réglés seule</strong>, à partir de vingt exemples.</span>
{: .nn-thread}

## Un neurone seul ne suffit pas

On donne au neurone un problème plus réaliste, et il échoue. On regarde pourquoi.
{: .nn-sub}

Bon, j'ai un peu triché. J'avais choisi ces vingt mails pour qu'une ligne droite suffise à les séparer. Une vraie boîte mail, c'est moins simple. Une newsletter peut contenir dix liens et être parfaitement légitime. Un oncle enthousiaste peut écrire tout en majuscules sans jamais mettre un lien. **Aucun des deux n'est un spam : il faut les deux signes à la fois.**

J'ai donc préparé quarante mails qui respectent cette règle : les spams sont tous dans le coin en haut à droite du graphique. Relançons le même neurone sur ces données.

<div data-nn="training" data-set="corner" data-max="30" data-title="Le même neurone, face à un problème qu'une droite ne résout pas"></div>

Trente passes, et il n'a pas progressé. On pourrait en faire mille, ça ne changerait rien. <span class="fluo">Un neurone ne sait tracer qu'une ligne droite</span>, et il en faut deux pour délimiter un coin. Où qu'il place sa ligne, il reste des mails du mauvais côté.

Cette limite est connue depuis longtemps : Marvin Minsky et Seymour Papert l'ont démontrée en 1969 dans un livre, *Perceptrons*, et on attribue souvent à ce livre le long désintérêt qui a suivi pour les réseaux de neurones. Pourtant, la solution se voit sur le graphique : <span class="fluo">pour tracer deux lignes, il faut deux neurones</span>.

<span><strong>3 boutons ne suffisent pas pour ce problème.</strong> Il faut plusieurs neurones, donc plus de boutons.</span>
{: .nn-thread}

## Le neurone apprend à douter

On remplace le oui ou non du neurone par une confiance entre 0 et 1, et on regarde comment il descend, pas à pas, vers le bon réglage.
{: .nn-sub}

Avant de brancher des neurones entre eux, il faut qu'on corrige un défaut que j'ai laissé de côté. Notre neurone répond 0 ou 1, et rien entre les deux. Qu'il se trompe d'un cheveu ou complètement, il reçoit la même correction. Tout seul, il s'en sort. Mais plusieurs neurones à la suite n'apprennent rien dans ces conditions.

Au lieu de trancher par oui ou par non, le neurone va donc donner une note entre 0 et 1, comme un pourcentage de certitude. Proche de 1, il est presque sûr que c'est un spam. Proche de 0, presque sûr que non.

Pour ça, on remplace le `if` par une petite fonction qui range n'importe quel total entre 0 et 1. Son nom fait plus peur que ce qu'elle fait : c'est la **sigmoïde**, tout simplement parce que sa courbe dessine un S.

<figure class="nn-figure">
<svg viewBox="0 0 640 250" role="img" aria-label="La courbe de la sigmoïde, en forme de S. Un total de moins 5 donne 0.01, un total de 0 donne 0.5, un total de 5 donne 0.99.">
  <g font-family="Poppins, sans-serif" font-size="12">
    <path d="M60 46 H580" stroke="rgba(255,255,255,0.18)" stroke-dasharray="4 5"/><path d="M60 196 H580" stroke="rgba(255,255,255,0.18)" stroke-dasharray="4 5"/>
    <path d="M320 36 V204" stroke="rgba(255,255,255,0.18)"/>
    <text x="50" y="50" text-anchor="end" fill="#8a93a6" font-size="11">1</text><text x="50" y="200" text-anchor="end" fill="#8a93a6" font-size="11">0</text>
    <polyline points="60.2,195.6 71.0,195.5 81.9,195.4 92.7,195.2 103.5,195.0 114.3,194.7 125.2,194.4 136.0,193.9 146.8,193.3 157.6,192.6 168.5,191.6 179.3,190.4 190.1,188.9 200.9,187.0 211.8,184.6 222.6,181.7 233.4,178.1 244.2,173.8 255.1,168.6 265.9,162.6 276.7,155.7 287.5,147.9 298.4,139.4 309.2,130.3 320.0,121.0 330.8,111.7 341.6,102.6 352.5,94.1 363.3,86.3 374.1,79.4 384.9,73.4 395.8,68.2 406.6,63.9 417.4,60.3 428.2,57.4 439.1,55.0 449.9,53.1 460.7,51.6 471.5,50.4 482.4,49.4 493.2,48.7 504.0,48.1 514.9,47.6 525.7,47.3 536.5,47.0 547.3,46.8 558.1,46.6 569.0,46.5 579.8,46.4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="103.5" cy="195.0" r="6" fill="#ffb020"/><text x="97.5" y="161.0" text-anchor="start" fill="#f2f4f8" font-weight="700" font-size="14">0.01</text><text x="97.5" y="178.0" text-anchor="start" fill="#8a93a6" font-size="11">« sûrement pas »</text>
    <circle cx="320.0" cy="121.0" r="6" fill="#ffb020"/><text x="334.0" y="127.0" text-anchor="start" fill="#f2f4f8" font-weight="700" font-size="14">0.5</text><text x="334.0" y="144.0" text-anchor="start" fill="#8a93a6" font-size="11">« je ne sais pas »</text>
    <circle cx="536.5" cy="47.0" r="6" fill="#ffb020"/><text x="542.5" y="71.0" text-anchor="end" fill="#f2f4f8" font-weight="700" font-size="14">0.99</text><text x="542.5" y="88.0" text-anchor="end" fill="#8a93a6" font-size="11">« sûrement »</text>
    <text x="103.5" y="226" text-anchor="middle" fill="#8a93a6" font-size="11">total −5</text><text x="320" y="226" text-anchor="middle" fill="#8a93a6" font-size="11">total 0</text><text x="536.5" y="226" text-anchor="middle" fill="#8a93a6" font-size="11">total 5</text>
    <text x="320" y="245" text-anchor="middle" fill="#5d667a" font-size="11">le total calculé par le neurone →</text>
  </g>
</svg>
<figcaption>La sigmoïde transforme le total du neurone en une réponse entre 0 et 1.</figcaption>
</figure>

La courbe se lit de gauche à droite. Un total très négatif donne une réponse proche de 0, un total très positif une réponse proche de 1, et entre les deux la réponse monte en douceur. Quand le total vaut zéro, elle vaut 0.5, ce qu'on peut lire comme « je ne sais pas ».

En Python, la sigmoïde tient en une ligne. Promis, c'est la seule formule de maths qu'on va décortiquer.

<div class="nn-py" data-id="sigmoid" data-title="La sigmoïde : n'importe quel total devient un nombre entre 0 et 1"><textarea>
import math

def sigmoid(score):
    return 1 / (1 + math.exp(-score))

print(round(sigmoid(-5), 2), sigmoid(0), round(sigmoid(5), 2))
</textarea></div>

Pas besoin de retenir cette ligne, mais on peut la lire sans faire de maths. Elle calcule « 1 divisé par 1 plus quelque chose ». Ce quelque chose, c'est `math.exp(-score)` : un nombre toujours positif, qui rétrécit quand le score monte et qui gonfle quand il descend. Le résultat ne dépend que de sa taille.

- Pour un score de **5**, il vaut 0.007, presque rien. On calcule 1 / 1.007, ce qui donne **0.99**.
- Pour un score de **0**, il vaut exactement 1. On calcule 1 / 2, ce qui donne **0.5**.
- Pour un score de **−5**, il vaut 148. On calcule 1 / 149, ce qui donne **0.01**.
{: .nn-rows}

Ce sont les trois valeurs que le bloc vient d'afficher, et les trois points du schéma.

<span class="fluo">Le neurone répond maintenant avec une confiance</span> : il annonce un spam, et il précise s'il en est sûr à 99 % ou à 55 %. Attention quand même, il peut se tromper en étant sûr de lui à 99 %.

Et la boucle d'entraînement ? Elle ne change pas. La seule différence, c'est que `error` n'est plus un entier.

<div class="nn-py" data-id="soft" data-title="Le même entraînement, avec des réponses nuancées"><textarea>
def soft_neuron(nb_links, nb_caps, w1, w2, bias):
    return sigmoid(nb_links * w1 + nb_caps * w2 + bias)

s1, s2, s_bias = 0.0, 0.0, 0.0
step = 0.05

for epoch in range(200):
    for nb_links, nb_caps, spam in mails:
        error = spam - soft_neuron(nb_links, nb_caps, s1, s2, s_bias)
        s1 += step * error * nb_links
        s2 += step * error * nb_caps
        s_bias += step * error

print("Majuscules partout   :", round(soft_neuron(6, 9, s1, s2, s_bias), 2))
print("Liens sans majuscule :", round(soft_neuron(9, 1, s1, s2, s_bias), 2))
print("Pile au milieu      :", round(soft_neuron(5, 5, s1, s2, s_bias), 2))
</textarea></div>

Quand le neurone annonce 0.9 pour un mail qui est bien un spam, l'erreur vaut 0.1 et les boutons bougent à peine. Quand il annonce 0.1 pour ce même mail, l'erreur vaut 0.9 et la correction est neuf fois plus forte. **Plus l'erreur est grosse, plus la correction est forte.**

Cette façon de régler les boutons porte un nom qui fait peur, la **descente de gradient**. Oubliez le mot une minute, et <span class="fluo">imaginez que vous descendez une colline dans le brouillard</span>. Vous ne voyez pas la vallée, mais vous sentez sous vos pieds de quel côté le sol penche. Vous faites un pas vers le bas, et vous recommencez. Quand la pente est raide vous faites un grand pas. Quand le sol devient presque plat vous en faites un petit, parce que le fond n'est plus loin.

L'entraînement fait exactement ça. La colline, c'est l'erreur du neurone : haute quand il se trompe beaucoup, basse quand il se trompe peu. Pour la dessiner, on garde un seul bouton, le poids des majuscules, et on trace l'erreur totale sur les vingt mails pour chacune des valeurs que ce bouton peut prendre. Dans les docs, cette erreur totale s'appelle la *loss*.

<div data-nn="descent" data-title="Une bille qui cherche le point le plus bas de la colline"></div>

La bille, c'est le bouton. À chaque pas elle descend, d'autant plus loin que la pente est raide. <span class="fluo">« Gradient » est simplement le mot savant pour cette pente</span>, et « descente de gradient » veut dire « descendre en suivant la pente ».

Dans le code, la ligne `s2 += step * error * nb_caps` calcule cette pente sans avoir besoin de tracer la courbe. Une démonstration mathématique justifie cette formule, et c'est le seul passage de l'article où je vous demande de me croire sur parole (comme je l'ai fait moi-même).

Essayez les trois tailles de pas. Avec la plus petite, la bille n'a pas atteint le fond après soixante pas. Avec la plus grande, elle passe par-dessus le creux et rebondit d'un versant à l'autre sans se stabiliser. Sur un vrai réseau, on cherche la bonne taille en tâtonnant, et je ne connais pas de méthode qui évite ça.

Un vrai réseau compte des millions de boutons. Chacun a sa pente, et ils descendent tous en même temps.

<span>Il n'y a toujours que trois boutons. Ce qui a changé, c'est la réponse : le neurone ne dit plus oui ou non, il donne une confiance entre 0 et 1. <strong>C'est ce qui manquait pour brancher plusieurs neurones ensemble.</strong></span>
{: .nn-thread}

## On branche plusieurs neurones ensemble

On relie des neurones pour former un réseau, et on regarde ce réseau plier sa frontière.
{: .nn-sub}

Revenons à notre coin. Prenons un neurone qui s'active quand le mail contient beaucoup de liens, et un autre qui s'active quand il contient beaucoup de majuscules. Un troisième neurone reçoit leurs deux réponses et annonce un spam quand ils sont actifs ensemble.

<span class="fluo">Ces trois neurones forment déjà un réseau.</span> Les deux premiers constituent la **couche cachée**. Le mot est trompeur, car leurs réponses n'ont rien de secret : un `print` suffit pour les lire. Ce qui manque, c'est leur corrigé. Pour chaque mail, les données disent « spam » ou « pas spam », et c'est la bonne réponse du neurone de sortie. Aucune colonne ne dit ce que les deux neurones du milieu auraient dû répondre.

<figure class="nn-figure">
<svg viewBox="0 0 680 290" role="img" aria-label="Schéma d'un réseau de trois neurones. Les deux entrées, liens et majuscules, alimentent deux neurones cachés : l'un s'active quand il y a beaucoup de liens, l'autre quand il y a beaucoup de majuscules. Un neurone de sortie reçoit leurs deux réponses et annonce un spam quand les deux sont actifs. Les données donnent les entrées et la bonne réponse de la sortie, pas ce que les neurones cachés doivent répondre.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#f2f4f8">
    <rect x="232" y="34" width="136" height="204" rx="20" fill="rgba(255,176,32,0.06)" stroke="#ffb020" stroke-width="1.5" stroke-dasharray="6 6"/>
    <text x="300" y="22" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="13">couche cachée</text>
    <path d="M130 86 L258 86" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M130 86 L262 172" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M130 186 L262 100" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M130 186 L258 186" stroke="#fff" stroke-width="1.6" opacity="0.55"/>
    <path d="M342 86 L452 124" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M342 186 L452 148" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M536 136 L584 136" stroke="#fff" stroke-width="1.6" opacity="0.55"/>
    <rect x="10" y="62" width="120" height="48" rx="14" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="91" text-anchor="middle" font-weight="600">liens</text>
    <rect x="10" y="162" width="120" height="48" rx="14" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="191" text-anchor="middle" font-weight="600">majuscules</text>
    <circle cx="300" cy="86" r="42" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="300" y="82" text-anchor="middle" font-size="11">beaucoup</text><text x="300" y="97" text-anchor="middle" font-size="11">de liens ?</text>
    <circle cx="300" cy="186" r="42" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="300" y="175" text-anchor="middle" font-size="11">beaucoup</text><text x="300" y="190" text-anchor="middle" font-size="11">de</text><text x="300" y="205" text-anchor="middle" font-size="11">majuscules ?</text>
    <circle cx="494" cy="136" r="42" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="494" y="132" text-anchor="middle" font-size="11">les deux</text><text x="494" y="147" text-anchor="middle" font-size="11">à la fois ?</text>
    <text x="632" y="142" text-anchor="middle" font-weight="700" font-size="17" fill="#ffb020">spam ?</text>
    <text x="70" y="262" text-anchor="middle" fill="#f2f4f8" font-weight="700" font-size="12">fourni par les données</text><text x="70" y="279" text-anchor="middle" fill="#8a93a6" font-size="11">8 liens, 9 majuscules</text>
    <text x="300" y="262" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="12">aucun corrigé</text><text x="300" y="279" text-anchor="middle" fill="#ffb020" font-size="11">rien ne dit quelle réponse est la bonne</text>
    <text x="494" y="262" text-anchor="middle" fill="#f2f4f8" font-weight="700" font-size="12">corrigé fourni</text><text x="494" y="279" text-anchor="middle" fill="#8a93a6" font-size="11">« ce mail est un spam »</text>
  </g>
</svg>
<figcaption>Trois neurones branchés ensemble : deux dans la couche cachée, un en sortie.</figcaption>
</figure>

Les neurones cachés utilisent une fonction plus simple que la sigmoïde, `max(0, total)`. Si le total est négatif le neurone renvoie zéro, et on dit qu'il est éteint. Sinon il renvoie son total. Les bibliothèques appellent cette fonction <span class="fluo">**ReLU**</span>, pour *rectified linear unit*. <span class="fluo">C'est un nom savant pour un `max`.</span>

Chaque neurone caché trace toujours une ligne droite. Le neurone de sortie combine ces lignes, et **la frontière finale se plie le long de chacune d'elles**, à la manière d'une feuille de papier. Lancez l'entraînement pour voir les plis se former.

<div data-nn="network" data-title="Un réseau qui apprend : chaque neurone caché ajoute un pli"></div>

C'est le graphique le plus important de la page. Prenez le temps de jouer avec.

Avec un seul neurone caché, on retrouve une droite et l'échec précédent. Avec deux, le réseau peut découper le coin, mais il n'y parvient pas toujours. Cliquez plusieurs fois sur « Nouveau tirage » : les boutons démarrent avec des valeurs aléatoires, et certains tirages n'aboutissent pas. Il arrive en particulier qu'un neurone soit éteint pour tous les mails. Il ne reçoit alors plus aucune correction et reste éteint jusqu'à la fin. On appelle ça un neurone mort.

C'est la raison pour laquelle **on prévoit toujours plus de neurones que le strict nécessaire**. Avec quatre ou huit, il en reste assez d'actifs même si l'un d'eux meurt.

Ici, le strict nécessaire se lit sur le graphique : un coin, c'est deux lignes droites, donc deux neurones cachés. Sur un vrai problème on ne peut plus rien dessiner, et personne ne sait calculer ce nombre à l'avance. On procède par essais : on en met beaucoup, on regarde si le réseau apprend, et on ajuste.

Essayez aussi les autres jeux de données. Entourer un îlot ou découper un damier demande plus de plis : comparez ce que donnent quatre neurones cachés, puis seize.

Avant de passer au code, comptons les boutons d'un réseau à quatre neurones cachés. Un neurone, c'est toujours la fonction de l'étape 1 : il reçoit des nombres, multiplie chacun par un poids, additionne et ajoute son biais. **Il lui faut donc un poids par nombre reçu.** Un neurone caché reçoit deux nombres, les liens et les majuscules. Le neurone de sortie en reçoit quatre, les réponses des quatre neurones cachés.

<figure class="nn-figure">
<svg viewBox="0 0 680 424" role="img" aria-label="Le compte des boutons sur le réseau. À gauche, deux entrées, qui sont de simples nombres. Au milieu, quatre neurones cachés. À droite, un neurone de sortie. Chaque fil porte un poids : huit fils relient les deux entrées aux quatre neurones cachés, quatre fils relient les neurones cachés à la sortie. Chaque neurone a un biais : quatre pour les neurones cachés, un pour la sortie. Huit plus quatre plus quatre plus un font dix-sept boutons.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#f2f4f8">
    <text x="70" y="20" text-anchor="middle" font-weight="700" font-size="12.5">2 entrées</text><text x="70" y="37" text-anchor="middle" fill="#8a93a6" font-size="10.5">de simples nombres</text><text x="330" y="20" text-anchor="middle" font-weight="700" font-size="12.5">4 neurones cachés</text><text x="330" y="37" text-anchor="middle" fill="#8a93a6" font-size="10.5">chacun refait le calcul de l'étape 1</text><text x="570" y="20" text-anchor="middle" font-weight="700" font-size="12.5">1 neurone de sortie</text><text x="570" y="37" text-anchor="middle" fill="#8a93a6" font-size="10.5">le même calcul</text>
    <path d="M120 160 L300 84" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 160 L300 160" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 160 L300 236" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 160 L300 312" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 84" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 160" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 236" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 312" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 84 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 160 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 236 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 312 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><circle cx="249.6" cy="105.3" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="160.0" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="214.7" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="269.4" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="126.6" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="181.3" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="236.0" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="290.7" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="118.2" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="171.4" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="224.6" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="277.8" r="5.5" fill="#ffd84d"/><rect x="20" y="138" width="100" height="44" rx="13" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="164" text-anchor="middle" font-weight="600">liens</text><rect x="20" y="214" width="100" height="44" rx="13" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="240" text-anchor="middle" font-weight="600">majuscules</text><circle cx="330" cy="84" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="82" text-anchor="middle" font-size="10">neurone</text><circle cx="330" cy="97" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="330" cy="160" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="158" text-anchor="middle" font-size="10">neurone</text><circle cx="330" cy="173" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="330" cy="236" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="234" text-anchor="middle" font-size="10">neurone</text><circle cx="330" cy="249" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="330" cy="312" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="310" text-anchor="middle" font-size="10">neurone</text><circle cx="330" cy="325" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="570" cy="198" r="38" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="570" y="195" text-anchor="middle" font-size="10.5">neurone</text><circle cx="570" cy="212" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><path d="M608 198 L628 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><text x="652" y="203" text-anchor="middle" font-weight="700" fill="#ffb020" font-size="13">spam ?</text>
    <text x="212" y="368" text-anchor="middle" font-weight="700" font-size="15">8 poids</text><text x="212" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">8 fils</text>
    <text x="330" y="368" text-anchor="middle" font-weight="700" font-size="15">4 biais</text><text x="330" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">4 neurones</text>
    <text x="446" y="368" text-anchor="middle" font-weight="700" font-size="15">4 poids</text><text x="446" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">4 fils</text>
    <text x="570" y="368" text-anchor="middle" font-weight="700" font-size="15">1 biais</text><text x="570" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">1 neurone</text>
    <text x="271" y="368" text-anchor="middle" fill="#8a93a6" font-size="15">+</text><text x="388" y="368" text-anchor="middle" fill="#8a93a6" font-size="15">+</text><text x="508" y="368" text-anchor="middle" fill="#8a93a6" font-size="15">+</text>
    <text x="646" y="369" text-anchor="middle" font-weight="700" font-size="17" fill="#ffb020">= 17</text>
    <circle cx="196.0" cy="412.0" r="5.5" fill="#ffd84d"/><text x="208" y="416" fill="#8a93a6" font-size="11">un poids, sur chaque fil</text><circle cx="366" cy="412" r="5" fill="none" stroke="#ffd84d" stroke-width="2.2"/><text x="378" y="416" fill="#8a93a6" font-size="11">un biais, dans chaque neurone</text>
  </g>
</svg>
<figcaption>Chaque cercle est un neurone. Il a un poids par fil qui lui arrive, et un biais. La sortie reçoit quatre fils, elle a donc quatre poids.</figcaption>
</figure>

<span><strong>On passe à 17 boutons.</strong> Il reste à écrire le code qui les règle.</span>
{: .nn-thread}

## Quand le réseau se trompe, à qui la faute ?

On répartit l'erreur entre les neurones, et on écrit un réseau complet en Python, sans bibliothèque.
{: .nn-sub}

Il nous reste à entraîner ce réseau. Pour le neurone de sortie, pas de problème : on connaît la bonne réponse. On calcule son erreur et on applique la règle habituelle, avec pour entrées les réponses des neurones cachés.

**Pour les neurones cachés, on ne connaît pas la bonne réponse.** Et sans bonne réponse, pas d'erreur à calculer, donc pas de correction.

L'astuce, c'est de répartir l'erreur de la sortie entre eux. Pensez à **une équipe après une mauvaise décision**. <span class="fluo">Le neurone de sortie a décidé en écoutant chacun de ses collègues plus ou moins attentivement, et cette attention correspond au poids.</span> Un neurone caché très écouté reçoit une grande part de l'erreur, un neurone peu écouté en reçoit une petite, et un neurone éteint, qui n'a rien dit, n'en reçoit aucune.

<figure class="nn-figure">
<svg viewBox="0 0 640 250" role="img" aria-label="Le neurone de sortie s'est trompé de 0.6. Le neurone caché très écouté, de poids 0.9, reçoit une part de 0.54. Le neurone peu écouté, de poids 0.2, reçoit 0.12. Le neurone éteint ne reçoit rien.">
  <g font-family="Poppins, sans-serif" font-size="12">
    <circle cx="172" cy="60" r="29" fill="rgba(255,255,255,0.05)" stroke="#fff" stroke-width="1.5" /><text x="172" y="64" text-anchor="middle" fill="#f2f4f8" font-size="9.5">très écouté</text><path d="M476 125 C 380 125, 300 60, 203 60" fill="none" stroke="#ffb020" stroke-width="9" stroke-linecap="round" opacity="0.9" /><text x="78" y="56" text-anchor="middle" fill="#8a93a6" font-size="11">poids 0.9</text><text x="78" y="73" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="13">part 0.54</text><circle cx="172" cy="125" r="29" fill="rgba(255,255,255,0.05)" stroke="#fff" stroke-width="1.5" /><text x="172" y="129" text-anchor="middle" fill="#f2f4f8" font-size="9.5">peu écouté</text><path d="M476 125 C 380 125, 300 125, 203 125" fill="none" stroke="#ffb020" stroke-width="2.5" stroke-linecap="round" opacity="0.9" /><text x="78" y="121" text-anchor="middle" fill="#8a93a6" font-size="11">poids 0.2</text><text x="78" y="138" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="13">part 0.12</text><circle cx="172" cy="190" r="29" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="172" y="194" text-anchor="middle" fill="#5d667a" font-size="9.5">éteint</text><path d="M476 125 C 380 125, 300 190, 203 190" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1" stroke-linecap="round" opacity="1" stroke-dasharray="3 6"/><text x="78" y="186" text-anchor="middle" fill="#8a93a6" font-size="11">poids 0.7</text><text x="78" y="203" text-anchor="middle" fill="#5d667a" font-weight="700" font-size="13">part 0</text>
    <circle cx="510" cy="125" r="34" fill="rgba(255,176,32,0.14)" stroke="#ffb020" stroke-width="2"/>
    <text x="510" y="121" text-anchor="middle" fill="#8a93a6" font-size="11">erreur</text>
    <text x="510" y="140" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="17">0.6</text>
    <text x="510" y="184" text-anchor="middle" fill="#8a93a6" font-size="11">neurone de sortie</text>
    <text x="330" y="236" text-anchor="middle" fill="#8a93a6" font-size="11">part = erreur × poids, ou zéro si le neurone était éteint</text>
  </g>
</svg>
<figcaption>L'erreur de la sortie est répartie entre les neurones cachés.</figcaption>
</figure>

En Python, la part d'un neurone caché s'écrit comme ça :

```python
blame = error * w_out[j] if hidden[j] > 0 else 0
```

Une fois cette part connue, on corrige le neurone caché avec la même règle que depuis le début, et chacun de ses boutons bouge de `step * blame * entrée`.

<span class="fluo">L'erreur repart vers l'arrière, par les mêmes connexions, multipliée par les mêmes poids.</span> Cette technique s'appelle la **rétropropagation**, ou *backpropagation*, et c'est elle qui a relancé le domaine au milieu des années 1980. Dans un réseau à dix couches, on refait ce partage dix fois, de la sortie vers l'entrée.

Voici les quarante mails et un réseau à quatre neurones cachés, donc dix-sept boutons. Le bloc est plus long que les précédents, mais pas de panique, il n'y a rien de nouveau dedans : des listes, des boucles `for`, et le calcul du neurone du début répété pour chaque neurone. Là encore, le bouton « Expliquer ligne par ligne » le parcourt avec vous.

Trois lignes méritent une explication.

- **`random.uniform(-1, 1)`** : les boutons démarrent avec des valeurs tirées au hasard. S'ils valaient tous zéro, les quatre neurones cachés seraient éteints, et aucun de leurs boutons ne bougerait jamais.
- **`random.seed(1)`** : <strong>un ordinateur ne tire pas vraiment au hasard, il déroule une suite de nombres à partir d'un point de départ qu'on appelle la graine, <em>seed</em> en anglais.</strong> En la fixant à 1, vous obtenez le même tirage que moi, et donc les mêmes résultats que ceux de l'article.
- **`/ 10`** : les entrées sont divisées par 10, car un réseau apprend mieux avec des nombres compris entre 0 et 1.
{: .nn-rows}

<div class="nn-py" data-id="netdef" data-title="Un réseau à quatre neurones cachés, avant entraînement"><textarea>
import random
random.seed(1)

all_mails = [
    (3, 9, 0), (8, 2, 0), (7, 10, 1), (9, 1, 0), (9, 0, 0), (7, 4, 0), (8, 3, 0), (3, 7, 0),
    (8, 8, 1), (7, 6, 1), (10, 2, 0), (3, 10, 0), (2, 8, 0), (6, 0, 0), (10, 1, 0), (2, 9, 0),
    (0, 4, 0), (4, 7, 0), (9, 6, 1), (6, 6, 1), (9, 7, 1), (3, 4, 0), (6, 10, 1), (4, 6, 0),
    (8, 6, 1), (8, 9, 1), (6, 9, 1), (10, 0, 0), (4, 9, 0), (9, 9, 1), (1, 10, 0), (9, 4, 0),
    (10, 7, 1), (1, 6, 0), (6, 1, 0), (0, 9, 0), (4, 8, 0), (0, 3, 0), (4, 2, 0), (7, 8, 1),
]

HIDDEN = 4   # le nombre de neurones cachés

# Chaque neurone caché : deux poids et un biais, comme le neurone du début
w_hidden = []
b_hidden = []
for j in range(HIDDEN):
    w_hidden.append([random.uniform(-1, 1), random.uniform(-1, 1)])
    b_hidden.append(0.0)

# Le neurone de sortie : un poids par neurone caché, et un biais
w_out = []
for j in range(HIDDEN):
    w_out.append(random.uniform(-1, 1))
b_out = 0.0

def forward(nb_links, nb_caps):
    x = [nb_links / 10, nb_caps / 10]

    # 1. Chaque neurone caché fait son calcul
    hidden = []
    for j in range(HIDDEN):
        total = x[0] * w_hidden[j][0] + x[1] * w_hidden[j][1] + b_hidden[j]
        hidden.append(max(0.0, total))

    # 2. Le neurone de sortie fait le sien, à partir de leurs réponses
    total = 0.0
    for j in range(HIDDEN):
        total += hidden[j] * w_out[j]
    out = sigmoid(total + b_out)

    return x, hidden, out

def predict(nb_links, nb_caps):
    return forward(nb_links, nb_caps)[2]

print("Avant entraînement, mail (8, 9) :", round(predict(8, 9), 2))
</textarea><ol class="nn-walk" hidden><li data-from="all_mails = [" data-to="(10, 7, 1)">Les quarante mails, sous la même forme qu'avant : liens, majuscules, spam ou non.</li><li data-from="HIDDEN = 4">Quatre neurones cachés. Vous pourrez changer ce nombre.</li><li data-from="w_hidden = []" data-to="b_hidden.append">Chaque neurone caché reçoit deux poids tirés au hasard et un biais à zéro. Ce sont les trois boutons du début, quatre fois.</li><li data-from="w_out = []" data-to="b_out = 0.0">Le neurone de sortie écoute les quatre neurones cachés : il lui faut un poids pour chacun, et son biais. Le compte y est, dix-sept boutons.</li><li data-from="x = [nb_links">On ramène les deux entrées entre 0 et 1.</li><li data-from="hidden = []" data-to="hidden.append">Chaque neurone caché fait le calcul que vous connaissez. <code>max(0.0, total)</code> l'éteint quand son total est négatif.</li><li data-from="total = 0.0" data-to="out = sigmoid">Le neurone de sortie fait le même calcul, sauf que ses entrées sont les réponses des neurones cachés. La sigmoïde en fait une confiance entre 0 et 1.</li><li data-from="return x, hidden, out">On renvoie aussi les valeurs intermédiaires, parce que l'entraînement en aura besoin.</li></ol></div>

Passons à l'entraînement. C'est à vous de placer le partage de l'erreur, il y a trois trous à remplir.

<div class="nn-py" data-id="net" data-title="L'entraînement du réseau, avec le partage de l'erreur"><textarea>
step = 0.3

for epoch in range(1, 201):
    errors = 0
    for nb_links, nb_caps, spam in all_mails:
        x, hidden, out = forward(nb_links, nb_caps)
        error = spam - out
        for j in range(HIDDEN):
            blame = error * «w_out[j]|hidden[j]~hidden[j] est ce que le neurone a répondu. Sa part dépend de l'attention que la sortie lui a prêtée, donc du poids.|step~step règle la taille des corrections, pas le partage de l'erreur.|?La part du neurone caché j dépend de l'attention que la sortie lui a prêtée. Dans quelle variable est-elle rangée ?» if hidden[j] > 0 else «0|error~Un neurone éteint n'a rien dit. Il ne prend aucune part de l'erreur.|1~Un neurone éteint n'a rien dit. Sa part est nulle.|?Et si le neurone caché était éteint, quelle part de l'erreur reçoit-il ?»
            w_out[j] += step * error * hidden[j]
            w_hidden[j][0] += step * «blame|error~error est l'erreur de la sortie. Le neurone caché n'en porte que sa part.|out~out est la réponse du réseau, pas une erreur.|?Le neurone caché se corrige avec sa propre part de l'erreur, qu'on vient de calculer. Comment s'appelle-t-elle ?» * x[0]
            w_hidden[j][1] += step * blame * x[1]
            b_hidden[j] += step * blame
        b_out += step * error
        errors += round(out) != spam
    print("Passe", epoch, ":", errors, "erreurs")
    if errors == 0:
        break

print("Après entraînement, mail (8, 9) :", round(predict(8, 9), 2))
print("Dix liens, aucune majuscule (10, 0) :", round(predict(10, 0), 2))
</textarea><ol class="nn-walk" hidden><li data-from="for epoch">Même boucle qu'avec un seul neurone : des passes, et dans chaque passe tous les mails.</li><li data-from="x, hidden, out = forward" data-to="error = spam - out">Le réseau répond, et on mesure l'erreur de la sortie. C'est la seule erreur qu'on sache calculer directement.</li><li data-from="blame = ">La part du neurone caché numéro <code>j</code> : l'erreur de la sortie, multipliée par l'attention qu'elle lui a prêtée. Zéro s'il était éteint.</li><li data-from="w_out[j] +=">Le neurone de sortie se corrige avec la règle de toujours. Son entrée, ici, c'est la réponse du neurone caché.</li><li data-from="w_hidden[j][0] +=" data-to="b_hidden[j] +=">Le neurone caché se corrige avec la même règle, en utilisant sa part <code>blame</code> à la place de l'erreur.</li><li data-from="b_out += ">Le biais de la sortie, comme avant.</li><li data-from="errors += round" data-to="break">On compte les mails mal classés, et on s'arrête dès qu'il n'y en a plus.</li></ol></div>

<div data-nn="result" data-cell="net" data-kind="grid" data-files="all_mails"></div>

**Le réseau découpe le coin en douze passes, sans aucune bibliothèque.** Le graphique est tracé en appelant votre fonction `predict`, et il se met à jour si vous modifiez le code.

Ces douze passes tiennent à peu de chose, et on va le voir avec trois essais. Remontez d'un bloc, donnez la valeur 1 à `HIDDEN` et relancez l'entraînement. Il fait ses deux cents passes pour rien, puisqu'on est revenu à une droite.

Remettez 4, puis changez `random.seed(1)` en `random.seed(4)`. C'est la graine vue plus haut : une autre graine donne un autre tirage au sort des boutons. Avec la graine 4, le réseau fait ses deux cents passes et se trompe encore sur quatre mails. Le code et les données n'ont pas bougé, **seul le point de départ a changé**. C'est le bouton « Nouveau tirage » de l'étape 5, et si l'article utilise la graine 1, c'est parce qu'elle marche.

Revenez enfin à `random.seed(1)` et supprimez les deux `/ 10` dans `forward`. Le réseau n'apprend plus rien. Les entrées étant dix fois plus grandes, les premières corrections sont dix fois trop fortes et éteignent les neurones cachés pour de bon.

<span><strong>Les 17 boutons sont réglés par du Python que vous avez complété vous-même.</strong> La suite utilise le même code avec plus de neurones.</span>
{: .nn-thread}

## Le réseau lit vos chiffres

On agrandit le même réseau, on l'entraîne sur 1 500 chiffres manuscrits, et il lit les vôtres.
{: .nn-sub}

Jusqu'ici on avait deux entrées, parce que ça se dessine sur un graphique. Mais le réseau marche pareil avec 64. Une image de 8 pixels sur 8 en niveaux de gris, c'est 64 nombres, et on peut les lui donner tels quels.

Les exemples viennent d'un [jeu de données](https://archive.ics.uci.edu/dataset/80/optical+recognition+of+handwritten+digits) constitué en 1998 par E. Alpaydin et C. Kaynak, et diffusé sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). J'en utilise 1 797 chiffres écrits à la main, accompagnés du chiffre que chaque personne voulait écrire. En voici vingt.

<div data-nn="samples" data-src="/assets/data/digits.csv" data-title="Vingt des 1 797 chiffres qui servent d'exemples"></div>

Ces images sont floues, et vous les lisez pourtant sans hésiter. Essayez d'imaginer la fonction qui distinguerait un 3 d'un 8 à partir de 64 niveaux de gris, à coups de `if`. **Pour ce genre de problème, il est plus simple de fournir des exemples que d'écrire des règles.**

Avec 64 entrées et plusieurs dizaines de neurones, les boucles écrites à la main deviennent longues et lentes. On va donc utiliser la bibliothèque [numpy](https://numpy.org/doc/stable/), qui fait les mêmes multiplications et les mêmes additions sur des tableaux entiers. Le bloc suivant charge les données et affiche une image telle que le réseau la reçoit.

<div class="nn-py" data-id="load" data-title="On charge 1 797 chiffres manuscrits" data-files="/assets/data/digits.csv"><textarea>
import numpy as np

data = np.loadtxt("digits.csv", delimiter=",")
images = data[:, :64] / 16        # 64 pixels par image, ramenés entre 0 et 1
labels = data[:, 64].astype(int)  # le chiffre attendu
print(images.shape[0], "images de", images.shape[1], "pixels")

# La première image, dessinée avec des caractères : plus le pixel est foncé, plus le caractère est chargé
for row in images[0].reshape(8, 8):
    line = ""
    for pixel in row:
        line += " .:*#"[int(pixel * 4)] * 2
    print(line)
print("Chiffre attendu :", labels[0])
</textarea></div>

Le réseau garde la même forme, avec une couche cachée entre les entrées et la sortie. Il compte 64 entrées, 32 neurones cachés et 10 sorties. En additionnant les poids et les biais, on retrouve les 2 410 boutons du début.

**Une seule chose change par rapport au réseau des mails : la sortie.** Jusqu'ici le réseau répondait à une question fermée, spam ou pas, et un neurone de sortie suffisait. Ici il doit choisir entre dix chiffres. Il lui faut dix neurones de sortie, un par chiffre, et chacun donne sa confiance.

Si on gardait une sigmoïde sur chacun, chaque neurone répondrait dans son coin. Le réseau pourrait annoncer « un 3 à 90 % » et « un 8 à 85 % » pour la même image, alors qu'elle ne contient qu'un seul chiffre.

<span class="fluo">On remplace donc les dix sigmoïdes par un partage : les dix neurones se répartissent 100 % de confiance.</span> Le plus gros total prend la plus grosse part, et les autres se partagent le reste. La réponse devient lisible, par exemple « un 3 à 92 %, un 8 à 5 % », et c'est ce qu'affiche le cadre noir du début de la page. Ce partage s'appelle **softmax**, et dans le code il tient en deux lignes.

Le reste du code, c'est ce que vous avez écrit à l'étape 6, en plus compact. Il y a quand même quatre écritures nouvelles.

- **`x @ W1`** : l'arobase est un opérateur de Python que numpy utilise pour faire, pour tous les neurones d'un coup, le « multiplier chaque entrée par son poids, puis additionner ». **Il remplace vos boucles `for`.** `W1` est le tableau qui contient tous les poids de la couche cachée.
- **`np.maximum(0, ...)`** : c'est le `max(0, total)` des neurones cachés, appliqué à tout un tableau.
- **`blame`** : c'est le partage de l'erreur, calculé pour tous les neurones cachés à la fois.
- **`/ 20`** : le réseau corrige ses boutons après chaque paquet de 20 images, appelé *batch*, plutôt qu'après chaque image. Les corrections sont moins brusques.
{: .nn-rows}

Le code est découpé en quatre blocs, à lancer dans l'ordre. Le bouton « Expliquer ligne par ligne » est là sur chacun.

On commence par mettre 297 images de côté. Le réseau ne les verra pas pendant l'entraînement, elles servent à le noter (à vérifier si ce qu'on a fait marche aussi pour ces images).

<div class="nn-py" data-id="split" data-title="On met 297 images de côté"><textarea>
train_x, train_y = images[:1500], labels[:1500]
test_x, test_y = images[1500:], labels[1500:]
print(len(train_x), "images pour apprendre,", len(test_x), "pour la note")
</textarea><ol class="nn-walk" hidden><li data-from="train_x, train_y" data-to="test_x, test_y">1 500 images pour apprendre, et les 297 dernières mises de côté pour la note finale.</li></ol></div>

On crée ensuite les boutons, rangés dans quatre tableaux et tirés au hasard, comme à l'étape 6.

<div class="nn-py" data-id="weights" data-title="Les 2 410 boutons, tirés au hasard"><textarea>
rng = np.random.default_rng(0)
W1 = rng.normal(0, 0.1, (64, 32))   # de 64 pixels vers 32 neurones cachés
b1 = np.zeros(32)
W2 = rng.normal(0, 0.1, (32, 10))   # de 32 neurones cachés vers 10 sorties
b2 = np.zeros(10)
print(W1.size + b1.size + W2.size + b2.size, "boutons")
</textarea><ol class="nn-walk" hidden><li data-from="W1 = rng" data-to="b2 = np.zeros">Les boutons, rangés dans quatre tableaux. 64 × 32 poids et 32 biais pour la couche cachée, 32 × 10 poids et 10 biais pour la sortie : 2 410 en tout.</li></ol></div>

Puis les fonctions qui font répondre le réseau. Il n'a encore rien appris, donc il répond au hasard : avec dix chiffres possibles, il tombe juste à peu près une fois sur dix.

<div class="nn-py" data-id="forward" data-title="Le réseau répond, avant d'avoir appris quoi que ce soit"><textarea>
def softmax(scores):
    exp = np.exp(scores - scores.max(axis=1, keepdims=True))
    return exp / exp.sum(axis=1, keepdims=True)

def forward(x):
    hidden = np.maximum(0, x @ W1 + b1)   # la couche cachée
    probs = softmax(hidden @ W2 + b2)     # dix pourcentages par image
    return hidden, probs

def accuracy(x, y):
    guesses = forward(x)[1].argmax(axis=1)   # le chiffre le plus probable
    return round(100 * (guesses == y).mean())

print("Avant entraînement :", accuracy(test_x, test_y), "% sur les images jamais vues")
</textarea><ol class="nn-walk" hidden><li data-from="def softmax" data-to="return exp / exp.sum">Softmax transforme dix totaux en dix pourcentages. Vous n'avez pas besoin de retenir ces deux lignes.</li><li data-from="def forward" data-to="return hidden, probs">Le même calcul qu'avant, pour un paquet d'images d'un coup. <code>x @ W1</code> fait toutes les multiplications et toutes les additions de la couche cachée.</li><li data-from="def accuracy" data-to="return round">La note : sur cent images, combien de fois le chiffre jugé le plus probable est le bon.</li></ol></div>

Et enfin l'entraînement. C'est la boucle de l'étape 6, par paquets de 20 images.

<div class="nn-py" data-id="digits" data-title="L'entraînement du réseau qui lit les chiffres" data-reset="weights"><textarea>
step = 0.3

for epoch in range(1, 31):
    for start in range(0, 1500, 20):
        x = train_x[start:start + 20]
        y = train_y[start:start + 20]
        hidden, probs = forward(x)

        expected = np.eye(10)[y]             # un 1 dans la case du bon chiffre
        error = expected - probs
        blame = (error @ W2.T) * (hidden > 0)

        W2 += step * hidden.T @ error / 20
        b2 += step * error.mean(axis=0)
        W1 += step * x.T @ blame / 20
        b1 += step * blame.mean(axis=0)
    if epoch % 5 == 0:
        print("Passe", epoch, ":", accuracy(train_x, train_y), "% sur les images vues,",
              accuracy(test_x, test_y), "% sur les autres")
</textarea><ol class="nn-walk" hidden><li data-from="for start in range" data-to="hidden, probs = forward(x)">On avance par paquets de 20 images, et le réseau donne sa réponse pour chacune.</li><li data-from="expected = np.eye" data-to="error = expected">L'erreur, comme toujours : ce qu'on attendait moins ce qu'il a répondu. Il y a simplement dix sorties au lieu d'une.</li><li data-from="blame = (error">Le partage de l'erreur entre les 32 neurones cachés. <code>(hidden &gt; 0)</code> met à zéro la part de ceux qui étaient éteints.</li><li data-from="W2 += step" data-to="b1 += step">La correction habituelle, <code>step * erreur * entrée</code>, en moyenne sur les 20 images du paquet.</li><li data-from="if epoch % 5" data-to="accuracy(test_x">Toutes les cinq passes, on affiche les deux notes.</li></ol></div>

La dernière ligne affiche deux scores : 99 % sur les images que le réseau a vues trente fois, 90 % sur celles qu'il découvre. Il perd neuf points, et il y a deux raisons possibles.

La première, c'est qu'il a retenu par cœur des détails de ses 1 500 images d'entraînement, qui ne lui servent à rien ailleurs. Ça s'appelle le **surapprentissage**, *overfitting* en anglais. C'est l'élève qui connaît les annales par cœur et qui sèche devant un sujet neuf.

La seconde, c'est que les images mises de côté ne ressemblent pas tout à fait aux autres. J'ai pris les 297 dernières du fichier, sans mélanger. Pour voir ce que ça change, remplacez les deux premières lignes du bloc « On met 297 images de côté » par celles-ci, qui tirent les images au hasard, puis relancez l'entraînement.

```python
order = np.random.default_rng(0).permutation(1797)
train_x, train_y = images[order[:1500]], labels[order[:1500]]
test_x, test_y = images[order[1500:]], labels[order[1500:]]
```

Le score sur les images jamais vues passe à 98 %. Le code est le même, et le réseau a toujours 1 500 images pour apprendre. Dans notre cas, c'est donc surtout la seconde raison qui joue. Je pense que les images du fichier sont rangées par personne, et qu'à la fin le réseau tombe sur des écritures qu'il n'a jamais croisées, mais je ne l'ai pas vérifié. J'ai gardé la coupe à 90 %, plus proche de ce qui vous attend avec votre propre écriture. Cliquez sur Restaurer avant de continuer.

<span class="fluo">Le seul score qui compte est celui qu'on mesure sur des données que le modèle n'a jamais vues.</span> Les 297 images mises de côté servaient à cela.

Il reste une épreuve plus dure, votre écriture, que le réseau n'a jamais croisée. Le cadre ci-dessous est celui du début de la page, branché cette fois sur le réseau que vous venez d'entraîner.

<div data-nn="draw" data-cell="digits" data-title="Dessinez un chiffre : cette fois, c'est votre réseau qui répond"></div>

Votre dessin est réduit à 64 nombres, puis passé à la fonction `forward` du bloc précédent. Changez le nombre de neurones cachés ou le nombre de passes, relancez, et redessinez.

<details class="nn-full" markdown="1">
<summary>Le code complet de cette étape, prêt à copier-coller</summary>

```python
import numpy as np

data = np.loadtxt("digits.csv", delimiter=",")
images = data[:, :64] / 16        # 64 pixels par image, ramenés entre 0 et 1
labels = data[:, 64].astype(int)  # le chiffre attendu

train_x, train_y = images[:1500], labels[:1500]
test_x, test_y = images[1500:], labels[1500:]

rng = np.random.default_rng(0)
W1 = rng.normal(0, 0.1, (64, 32))   # de 64 pixels vers 32 neurones cachés
b1 = np.zeros(32)
W2 = rng.normal(0, 0.1, (32, 10))   # de 32 neurones cachés vers 10 sorties
b2 = np.zeros(10)

def softmax(scores):
    exp = np.exp(scores - scores.max(axis=1, keepdims=True))
    return exp / exp.sum(axis=1, keepdims=True)

def forward(x):
    hidden = np.maximum(0, x @ W1 + b1)   # la couche cachée
    probs = softmax(hidden @ W2 + b2)     # dix pourcentages par image
    return hidden, probs

def accuracy(x, y):
    guesses = forward(x)[1].argmax(axis=1)   # le chiffre le plus probable
    return round(100 * (guesses == y).mean())

step = 0.3

for epoch in range(1, 31):
    for start in range(0, 1500, 20):
        x = train_x[start:start + 20]
        y = train_y[start:start + 20]
        hidden, probs = forward(x)

        expected = np.eye(10)[y]             # un 1 dans la case du bon chiffre
        error = expected - probs
        blame = (error @ W2.T) * (hidden > 0)

        W2 += step * hidden.T @ error / 20
        b2 += step * error.mean(axis=0)
        W1 += step * x.T @ blame / 20
        b1 += step * blame.mean(axis=0)
    if epoch % 5 == 0:
        print("Passe", epoch, ":", accuracy(train_x, train_y), "% sur les images vues,",
              accuracy(test_x, test_y), "% sur les autres")
```

Pour le lancer chez vous, il faut numpy (`pip install numpy`) et le fichier [digits.csv](/assets/data/digits.csv) dans le même dossier.

</details>

Vous verrez qu'il se trompe plus souvent que celui du haut de la page. Les deux ont pourtant le même code et le même nombre de boutons. Celui du haut a vu plus d'exemples : chaque image lui a été montrée plusieurs fois, un peu décalée ou un peu penchée. **Le code est le même, seuls les exemples sont plus nombreux**, et ça suffit pour que le réseau tolère mieux une écriture inconnue.

Quand il se trompe, regardez la petite image de 8 pixels sur 8 affichée à côté de sa réponse. C'est tout ce qu'il reçoit, et bien souvent vous hésiteriez aussi.

Certaines écritures passent mal quoi qu'on fasse. Le 1 avec une barre à la base est souvent pris pour un 2, sans doute parce que les personnes qui ont fourni les exemples ne l'écrivaient pas ainsi. **Le réseau ne connaît que ce que ses exemples contiennent.**

<span><strong>2 410 boutons, réglés par trente lignes de Python</strong>, lisent maintenant votre écriture.</span>
{: .nn-thread}

## On simplifie tout avec une bibliothèque

On réécrit le réseau des chiffres avec PyTorch, et on retrouve dans ses quelques lignes tout ce qu'on a fait à la main.
{: .nn-sub}

Jusqu'ici vous avez tout écrit à la main : les multiplications, le partage de l'erreur, la correction des boutons. C'était voulu, pour voir ce que fait chaque ligne. **Dans la vraie vie, personne ne fait ça.** On confie ces calculs à une bibliothèque, le plus souvent [PyTorch](https://docs.pytorch.org/docs/stable/), et on ne garde que les décisions : combien de neurones, combien de passes, quelle taille de pas.

Les quatre blocs qui suivent ne s'exécutent pas dans la page, parce que PyTorch est trop lourd pour un navigateur. Mis bout à bout, ils forment un script complet, celui du réseau de l'étape 7, que vous pourrez lancer sur votre machine. On va les lire un par un.

Le premier bloc charge les données. C'est le même fichier `digits.csv` qu'à l'étape 7 : 1 797 lignes, avec 64 pixels puis le chiffre attendu. La seule nouveauté, c'est `torch.tensor` : PyTorch ne travaille pas sur les tableaux numpy mais sur les siens, les *tensors*, et il faut lui dire quel type de nombres ils contiennent.

```python
import numpy as np
import torch
from torch import nn

data = np.loadtxt("digits.csv", delimiter=",")
images = torch.tensor(data[:, :64] / 16, dtype=torch.float32)   # 64 pixels par image, entre 0 et 1
labels = torch.tensor(data[:, 64], dtype=torch.long)            # le chiffre attendu

train_x, train_y = images[:1500], labels[:1500]   # 1 500 images pour l'entraînement
test_x, test_y = images[1500:], labels[1500:]     # 297 images mises de côté
```

Le deuxième bloc construit le réseau.

```python
torch.manual_seed(0)   # la graine, comme random.seed à l'étape 6

model = nn.Sequential(
    nn.Linear(64, 32),
    nn.ReLU(),
    nn.Linear(32, 10),
)
```

`nn.Sequential` enchaîne des étapes, dans l'ordre où les nombres les traversent.

- **`nn.Linear(64, 32)`** : une couche de 32 neurones, qui reçoivent chacun 64 entrées. Elle crée et range pour vous les 64 × 32 poids et les 32 biais, ceux que nous appelions `W1` et `b1`, et elle les tire au hasard au départ.
- **`nn.ReLU()`** : le `max(0, total)` des neurones cachés.
- **`nn.Linear(32, 10)`** : la couche de sortie, dix neurones qui écoutent les 32 neurones cachés. Ce sont nos `W2` et `b2`.
{: .nn-rows}

Reste une question : d'où sortent le 64, le 32 et le 10, et comment on les trouve pour un autre problème ? Deux de ces nombres sont imposés par les données, un seul se choisit.

- **64** : imposé. Une image fait 8 pixels sur 8, donc 64 nombres en entrée.
- **10** : imposé. Il y a dix chiffres possibles, donc dix sorties.
- **32** : c'est vous qui choisissez. C'est le nombre de neurones cachés. La seule contrainte, c'est qu'il soit le même dans les deux lignes, puisque ce qui sort de la première couche entre dans la seconde.
{: .nn-rows}

Est-ce que c'est grave de se tromper ? Sur un nombre imposé, vous le saurez tout de suite : si vous écrivez 60 au lieu de 64, ou si les deux 32 ne correspondent pas, PyTorch s'arrête avec une erreur de dimensions. Sur le nombre qu'on choisit, rien ne casse, le réseau apprend seulement plus ou moins bien. Celui de l'étape 7 reconnaît 79 % des images jamais vues avec 4 neurones cachés, 90 % avec 32 et 91 % avec 64. **On essaie, on regarde le score, et on garde ce qui marche.**

<span class="fluo">Ces trois lignes remplacent la création des boutons et la fonction `forward`.</span> Il manque softmax, qui se trouve dans le bloc suivant.

Le troisième bloc entraîne le réseau, sur les `train_x` et `train_y` du premier bloc.

```python
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.3)

for epoch in range(30):
    for start in range(0, 1500, 20):
        x = train_x[start:start + 20]
        y = train_y[start:start + 20]

        loss = loss_fn(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
```

Les deux boucles `for` sont les vôtres : trente passes, et des paquets de vingt images. Tout le reste tient dans quatre lignes.

Le schéma reprend ce bloc. Les deux boucles sont les deux cadres, et chaque ligne est mise en face de ce que vous aviez écrit à la main.

<figure class="nn-figure">
<svg viewBox="0 0 720 452" role="img" aria-label="Le bloc d'entraînement PyTorch dessiné comme deux cadres emboîtés. Le cadre extérieur est la boucle des 30 passes. Le cadre intérieur est la boucle des 75 paquets de 20 images. À l'intérieur, cinq lignes : on prend 20 images, le réseau répond et on mesure son erreur, on efface le partage précédent, on partage l'erreur, on tourne un peu chaque bouton. En tout, 2 250 corrections.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#f2f4f8">
    <rect x="10" y="10" width="700" height="432" rx="18" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
    <text x="28" y="39" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="14" font-weight="700">for epoch in range(30):</text><text x="692" y="39" text-anchor="end" font-size="12" font-weight="700">↻ 30 passes sur les 1 500 images</text>
    <rect x="40" y="56" width="654" height="344" rx="14" fill="rgba(255,176,32,0.05)" stroke="#ffb020" stroke-width="1.5"/>
    <text x="58" y="84" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="14" font-weight="700">for start in range(0, 1500, 20):</text><text x="676" y="84" text-anchor="end" font-size="12" font-weight="700" fill="#ffb020">↻ 75 paquets de 20 images par passe</text>
    <rect x="70" y="100" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="121" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">x = train_x[start:start + 20]    y = train_y[start:start + 20]</text><text x="86" y="140" font-size="12" fill="#f2f4f8">On prend les 20 images suivantes, et leurs 20 bons chiffres.</text>
    <rect x="70" y="158" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="179" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">loss = loss_fn(model(x), y)</text><text x="86" y="198" font-size="12" fill="#f2f4f8">Le réseau répond, et on mesure son erreur.</text><text x="664" y="177" text-anchor="end" font-size="10.5" fill="#8a93a6">à la main, c'était</text><text x="664" y="195" text-anchor="end" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11" fill="#c5cbd8">forward(x), puis expected - probs</text>
    <rect x="70" y="216" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="237" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">optimizer.zero_grad()</text><text x="86" y="256" font-size="12" fill="#f2f4f8">On efface le partage du paquet précédent.</text>
    <rect x="70" y="274" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="295" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">loss.backward()</text><text x="86" y="314" font-size="12" fill="#f2f4f8">On partage l'erreur entre tous les boutons.</text><text x="664" y="293" text-anchor="end" font-size="10.5" fill="#8a93a6">à la main, c'était</text><text x="664" y="311" text-anchor="end" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11" fill="#c5cbd8">blame = (error @ W2.T) * (hidden &gt; 0)</text>
    <rect x="70" y="332" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="353" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">optimizer.step()</text><text x="86" y="372" font-size="12" fill="#f2f4f8">On tourne un peu chaque bouton.</text><text x="664" y="351" text-anchor="end" font-size="10.5" fill="#8a93a6">à la main, c'était</text><text x="664" y="369" text-anchor="end" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11" fill="#c5cbd8">W1 += step * x.T @ blame / 20</text>
    <text x="360" y="426" text-anchor="middle" font-size="13"><tspan font-weight="700">30 passes × 75 paquets = 2 250 corrections</tspan><tspan fill="#8a93a6"> des 2 410 boutons</tspan></text>
  </g>
</svg>
<figcaption>Le bloc d'entraînement : deux boucles, et cinq lignes à l'intérieur.</figcaption>
</figure>

- **`loss = loss_fn(model(x), y)`** : `model(x)` fait répondre le réseau, c'est notre `forward`. `loss_fn` compare ses réponses aux bons chiffres et en tire un seul nombre, l'erreur du paquet. C'est la *loss* de l'étape 4, la hauteur de la colline. `CrossEntropyLoss` applique aussi softmax, ce qui explique son absence dans le bloc précédent.
- **`loss.backward()`** : c'est le partage de l'erreur de l'étape 6. PyTorch remonte le réseau de la sortie vers l'entrée et calcule, pour chaque bouton, dans quel sens le tourner et de combien.
- **`optimizer.step()`** : c'est la correction. Chaque bouton bouge de `lr` fois ce que `backward` vient de calculer. `lr`, pour *learning rate*, est notre `step`, et `SGD` est le nom que les bibliothèques donnent à la descente de gradient.
- **`optimizer.zero_grad()`** : PyTorch garde en mémoire les calculs du paquet précédent. Cette ligne les efface avant de traiter le suivant.
{: .nn-rows}

Même question pour les nombres de ce bloc. Là encore, un seul est imposé.

- **1500** : imposé, c'est le nombre d'images qu'on a pour l'entraînement.
- **20** : la taille des paquets, à choisir. Avec des petits paquets le réseau se corrige plus souvent, mais chaque correction est plus brusque. On voit souvent 16, 32 ou 64.
- **30** : le nombre de passes, à choisir. On regarde le score sur les images jamais vues, et on s'arrête quand il ne monte plus. À l'étape 7 il valait 85 % après 5 passes, 89 % après 20 et 90 % après 30.
- **`lr=0.3`** : la taille du pas, à choisir. C'est la bille de l'étape 4 : trop petit elle n'arrive pas en bas, trop grand elle rebondit.
{: .nn-rows}

Ces nombres qu'on choisit ont un nom, les **hyperparamètres**. <span class="fluo">Personne ne les calcule : on part d'une valeur courante, on lance l'entraînement, on regarde le score, et on ajuste.</span> Se tromper coûte un entraînement de plus, donc quelques secondes ici. Sur un gros modèle le même tâtonnement se compte en heures de carte graphique, et c'est pour ça qu'on commence petit.

J'ai pris un raccourci ici : j'ai comparé les réglages sur les 297 images, celles qui donnent aussi la note finale. À force de garder le réglage qui leur convient le mieux, la note devient trop flatteuse. Normalement on coupe les données en trois : un paquet pour apprendre, un pour choisir les réglages (la *validation*), et un dernier qu'on ne regarde qu'une fois, à la fin.

Le dernier bloc note le réseau sur les 297 images qu'il n'a jamais vues, comme à l'étape 7.

```python
guesses = model(test_x).argmax(dim=1)   # pour chaque image, le chiffre le plus probable
score = (guesses == test_y).float().mean().item()
print(round(100 * score), "% sur les images jamais vues")
```

Chez moi il affiche 90 %, le même score qu'avec le code écrit à la main.

Pour le lancer sur votre machine, il vous faut Python, puis trois étapes.

1. Installez les deux bibliothèques avec `pip install torch numpy`. PyTorch est volumineux, le téléchargement prend quelques minutes.
2. Téléchargez [digits.csv](/assets/data/digits.csv) et [le script complet](/assets/data/reseau_pytorch.py), et rangez-les dans le même dossier.
3. Dans ce dossier, lancez `python reseau_pytorch.py`.
{: .nn-steps}

**Tout l'intérêt de la bibliothèque tient dans `backward()`.** Vous avez écrit le partage de l'erreur à la main, pour une seule couche cachée. PyTorch le déduit tout seul, pour deux couches comme pour deux cents, et peut le faire tourner sur une carte graphique.

<span><strong>Toujours 2 410 boutons</strong>, mais vous n'écrivez plus que les décisions. La bibliothèque fait les calculs.</span>
{: .nn-thread}

## Et ChatGPT, dans tout ça ?

On regarde ce qui change, et ce qui ne change pas, quand on passe à des milliards de boutons.
{: .nn-sub}

Le modèle qui fait tourner ChatGPT compte des milliards de boutons au lieu de 2 410, et ses neurones sont branchés selon un plan plus élaboré, qu'on appelle le *transformer*. Ses exemples sont des textes, découpés en morceaux de mots.

Sa sortie (du moins d'après ce que j'ai pu lire, je suis très loin de comprendre comment tout cela marche) ressemble pourtant à celle de notre réseau de chiffres. Nous avions dix neurones de sortie, un par chiffre. Lui en a de l'ordre de cent mille, un par morceau de mot possible, et softmax répartit 100 % de confiance entre eux. **Il choisit le morceau suivant, l'ajoute au texte, et recommence.**

<span class="fluo">La boucle d'entraînement est celle que vous avez écrite</span> : le modèle prédit le mot suivant, on compare avec le vrai, on partage l'erreur, et on corrige un peu chaque bouton. Ce qui coûte cher, c'est la répétition. Il faut corriger des milliards de boutons, pour des milliards d'exemples, et c'est à cela que servent les fermes de cartes graphiques.

<span><strong>3 boutons, puis 17, puis 2 410, puis des milliards.</strong> À chaque fois, c'est la même boucle qui les règle.</span>
{: .nn-thread}

Remontez tout en haut de la page, et dessinez un chiffre dans le cadre noir. Vous savez maintenant ce qui se passe derrière : 64 nombres entrent, 2 410 boutons les multiplient et les additionnent, et dix confiances sortent.

Pour continuer, le mieux est de modifier le code. Donnez huit neurones cachés au réseau qui trie les mails. Réduisez celui des chiffres à quatre neurones, et regardez quels chiffres il confond en premier. Puis remplacez mes données par les vôtres : deux colonnes d'un tableur et une troisième à prédire suffisent pour commencer.

Si vous voulez aller plus loin, voici quatre références, toutes en anglais.

- [3Blue1Brown, *Neural networks*](https://www.3blue1brown.com/topics/neural-networks) : une série de vidéos très visuelles. L'image des boutons s'y trouve déjà, sous le nom de *knobs and dials*.
- [Michael Nielsen, *Neural Networks and Deep Learning*](http://neuralnetworksanddeeplearning.com/) : un livre en ligne gratuit qui suit le même chemin que cette page, avec les maths en plus.
- [Andrej Karpathy, *Neural Networks: Zero to Hero*](https://karpathy.ai/zero-to-hero.html) : il écrit lui aussi tout à la main avant d'utiliser PyTorch, et va jusqu'à un petit GPT.
- [TensorFlow Playground](https://playground.tensorflow.org/) : un réseau à régler dans le navigateur, pour continuer à regarder une frontière se plier.
{: .nn-rows}

La suite
{: .nn-kicker}

Ce billet est le premier d'une série. Les suivants sont en cours de rédaction, et je les publierai si celui-ci vous a été utile. Voici ce que j'ai prévu.

- **Jour 2. Le fichier de modèle.** Les 2 410 boutons disparaissent quand on ferme l'onglet. Comment les enregistrer dans un fichier, les recharger, et les utiliser depuis un autre programme.
- **Jour 3. Vérifier la qualité d'un modèle.** Un score de 90 % ne dit pas quelles réponses sont fausses. Quelles mesures regarder, et comment savoir si un modèle est utilisable.
- **Jour 4. PyTorch.** Le réseau de cet article réécrit avec la bibliothèque, puis entraîné sur des images plus grandes, avec une carte graphique.
- **Jour 5. Hugging Face.** Comment y déposer un modèle, et comment en récupérer un déjà entraîné pour l'adapter à son besoin.
- **Jour 6. La distillation.** Entraîner un petit réseau à imiter un gros, pour obtenir un modèle plus léger.
- **Jour 7. Du chiffre au texte.** Ce qui change quand le réseau doit prédire des mots : le découpage du texte, et l'architecture des transformers.
{: .nn-rows}

Et bravo. Vous avez écrit un neurone, vous l'avez entraîné, vous en avez branché plusieurs et vous leur avez appris à lire des chiffres, avec une seule règle de correction et beaucoup de boucles `for`. Il y a un an et demi, je ne savais même pas qu'un développeur pouvait faire ça. <span class="fluo">C'est possible, et vous venez de le faire.</span>
