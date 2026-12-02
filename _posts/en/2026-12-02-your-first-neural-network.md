---
layout: post
type: post
title: "Your first neural network, for developers who are scared of math"
excerpt: "You write code, and neural networks intimidate you? This page starts with three lines of Python and ends with a network that reads the digits you draw. No derivatives, nothing to install: all the code runs in your browser."
description: "Neural networks explained to developers who are scared of math: from a first neuron to handwritten digit recognition, with Python that runs in the browser."
date: 2026-12-02
status: publish
published: true
permalink: /en/:title/
language: en
canonical: /votre-premier-reseau-de-neurones
fr_permalink: /votre-premier-reseau-de-neurones
categories: [tech, AI]
tags: [ai, neural networks, python, tutorial, machine learning, deep learning]
no_toc: false
---

<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preload" href="/assets/data/digits-net.json" as="fetch" crossorigin>
<link rel="stylesheet" href="/assets/css/nn-lab.css?{{ site.time | date: '%s' }}">
<script src="/assets/js/nn-lab.js?{{ site.time | date: '%s' }}" defer></script>

Day 1 of a series for developers who are new to AI
{: .nn-kicker}

Draw a digit in the black box, with your mouse or your finger.
{: .nn-lead}

<div data-nn="draw" data-weights="/assets/data/digits-net.json" data-title="Draw a digit, the network tells you which one it is"></div>

The program that just read your digit is a neural network, about thirty lines of Python long. <span class="fluo">This page shows you how to build the same thing</span>, even if you know nothing about artificial intelligence or machine learning.

<aside class="nn-why" markdown="1">
Why I wrote this
{: .nn-why-kicker}

A year and a half ago, I had no idea this was even possible: writing your own neural network when you're a developer, with no background in math or data science. **It turns out you can.** It isn't that scary either, as long as you're willing to get your hands dirty. I'm no expert, far from it. I wrote this for developers who, like me, are starting from zero. **This page is here to help you see more clearly.** **It's for every developer who flinches at the word AI, or who finds something a bit mystical about it.**
</aside>

**Building a neural network feels out of reach.** Nearly every explanation out there opens with partial derivatives and matrix products. That's a shame, because the subject gets much friendlier once you start with practice. **Developers are no dumber than anyone else**, and a neural network is, after all, something you write in code.

So let's start from code. We'll take a three-line program that any developer can read, and grow it together, one small step at a time, until it becomes the one behind the black box. **If you can read an `if` and a `for` loop, you can follow along.**

We're going to write everything by hand. In real life you'd use a specialized library, and we'll get to that at the end, once things have fallen into place.

One word comes up throughout: "knob". The network in the black box holds 2,410 numbers. I call them knobs, like the ones on a mixing desk: turn one, and the program's answer shifts a little. <span class="fluo">A neural network is a set of knobs, plus a program that tunes them on its own from examples.</span> At the end of each step, a yellow box tells you how many knobs we have and how they got tuned.

<span><strong>Together, we're going to add knobs to a mixing desk, and find a way to set them right.</strong></span>
{: .nn-thread}

<figure class="nn-figure nn-desk">
<svg viewBox="0 0 700 250" role="img" aria-label="A mixing desk: a drawing goes in on the left, passes through rows of knobs, and an answer comes out on the right. One knob turns, and the confidence of the answer changes.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#8a93a6">
    <rect x="30" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="69" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="82" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="95" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="108" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="60" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="56" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="73" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="86" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="82" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="95" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="108" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="99" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="112" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="125" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="56" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="69" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="82" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="95" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="108" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="138" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="30" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="43" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="56" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="69" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="82" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.85"/><rect x="95" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="108" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/><rect x="121" y="151" width="11" height="11" rx="2" fill="#fff" opacity="0.07"/>
    <text x="81" y="186" text-anchor="middle">your drawing</text>
    <path d="M148 111 H196" stroke="#fff" stroke-width="2" opacity="0.6"/><path d="M190 105 l8 6 -8 6" fill="none" stroke="#fff" stroke-width="2" opacity="0.6"/>
    <rect x="204" y="28" width="344" height="168" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)"/>
    <circle cx="232" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="232" y1="62" x2="222.7" y2="58.3" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="268" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="268" y1="62" x2="270.0" y2="52.2" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="304" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="304" y1="62" x2="298.4" y2="53.7" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="340" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="340" y1="62" x2="344.5" y2="53.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="376" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="376" y1="62" x2="381.4" y2="53.6" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="412" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="412" y1="62" x2="402.8" y2="65.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="448" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="448" y1="62" x2="440.0" y2="68.0" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="484" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="484" y1="62" x2="494.0" y2="61.6" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="520" cy="62" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="520" y1="62" x2="511.1" y2="57.4" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="232" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="232" y1="114" x2="222.7" y2="110.4" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="268" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="268" y1="114" x2="275.8" y2="120.3" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="304" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="304" y1="114" x2="302.7" y2="104.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="340" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="340" y1="114" x2="350.0" y2="113.6" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="376" cy="114" r="15" fill="#1d2230" stroke="#ffb020" stroke-width="2"/><g class="nn-knob-turn" style="transform-origin:376px 114px"><line x1="376" y1="114" x2="376" y2="103" stroke="#ffb020" stroke-width="3" stroke-linecap="round"/></g><circle cx="412" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="412" y1="114" x2="417.9" y2="105.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="448" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="448" y1="114" x2="438.0" y2="114.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="484" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="484" y1="114" x2="489.7" y2="105.8" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="520" cy="114" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="520" y1="114" x2="530.0" y2="115.0" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="232" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="232" y1="166" x2="233.0" y2="156.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="268" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="268" y1="166" x2="276.9" y2="161.4" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="304" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="304" y1="166" x2="311.0" y2="158.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="340" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="340" y1="166" x2="330.8" y2="170.0" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="376" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="376" y1="166" x2="385.2" y2="162.1" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="412" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="412" y1="166" x2="416.0" y2="156.8" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="448" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="448" y1="166" x2="440.2" y2="159.8" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="484" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="484" y1="166" x2="475.5" y2="171.3" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/><circle cx="520" cy="166" r="13" fill="#1d2230" stroke="rgba(255,255,255,0.28)"/><line x1="520" y1="166" x2="530.0" y2="166.9" stroke="#f2f4f8" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    <text x="376" y="222" text-anchor="middle">2,410 knobs</text>
    <path d="M556 111 H596" stroke="#fff" stroke-width="2" opacity="0.6"/><path d="M590 105 l8 6 -8 6" fill="none" stroke="#fff" stroke-width="2" opacity="0.6"/>
    <text x="648" y="118" text-anchor="middle" font-size="64" font-weight="700" fill="#ffb020">3</text>
    <rect x="610" y="140" width="76" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
    <rect class="nn-desk-meter" x="610" y="140" width="76" height="8" rx="4" fill="#ffb020"/>
    <text x="648" y="170" text-anchor="middle">confidence</text>
  </g>
</svg>
<figcaption>Turn a knob, and the answer shifts a little.</figcaption>
</figure>

## A neuron is three knobs

We write a neuron in three lines of Python, then set its three numbers by hand.
{: .nn-sub}

A drawn digit is 64 pixels, and I don't know how to plot a graph in 64 dimensions. So let's begin with an easier problem: deciding whether an email is spam, using just two numbers to describe it.

**Two things often give spam away**:

1. it's stuffed with links,
2. it's full of CAPITAL LETTERS.
{: .nn-steps .nn-cases}

Yes, that's a caricature. A real filter looks at plenty of other things, but two numbers are enough to understand the idea, and they fit on a graph. So I made up twenty emails. For each one I counted the links and the words in capitals, then noted whether it was spam.

If I asked you to write the filter, you'd probably start with this:

```python
def is_spam(nb_links, nb_caps):
    return nb_links > 6 and nb_caps > 4
```

We've all written that kind of function. You eyeball a few emails, pick the 6 and the 4, and tweak them the day some spam slips through.

**A neuron does the same job, except it finds its numbers by itself.** Its calculation is simpler than your `if`, and takes four moves:

1. It multiplies the number of links by a first number, **`w1`**.
2. It multiplies the number of capitals by a second one, **`w2`**.
3. It adds the two results, plus a third number, **`bias`**, which is the same for every email.
4. It checks whether the total is above zero.
{: .nn-steps}

Above zero, it answers 1, "this is spam". Otherwise it answers 0.

That third number is called the **bias**, and <span class="fluo">it sets how suspicious the neuron is</span>. At −6, every email starts six points behind, and needs plenty of links and capitals to climb back above zero. At zero, a single link would be enough to cry spam.

Let's put that in Python. Two pieces are missing from the function below, and it's up to you to fill them in. Each one comes with a question to guide you, and if you pick the wrong answer, you'll be told why. Once it's complete, the code runs right here on the page.

<div class="nn-py" data-id="neuron" data-title="A complete neuron"><textarea>
def neuron(nb_links, nb_caps, w1, w2, bias):
    # w1: the weight of links. w2: the weight of capitals.
    # bias: how far behind (or ahead) every email starts.
    score = nb_links * «w1|w2~w2 is the weight of capitals. Links have their own.|bias~The bias doesn't multiply anything, it gets added at the end.|?The number of links is multiplied by its own weight. Which of the three is it?» + nb_caps * «w2|w1~w1 is already taken by the links.|nb_links~An input is multiplied by a weight, not by the other input.|?Same thing for capitals: which weight do we multiply them by?» + bias
    return 1 if score > 0 else 0

# An email with 8 links and 9 words in capitals
print(neuron(8, 9, w1=0.5, w2=0.5, bias=-6))

# An email with 2 links and just 1 word in capitals
print(neuron(2, 1, w1=0.5, w2=0.5, bias=-6))
</textarea></div>

It prints 1 for the first email (spam) and 0 for the second. <span class="fluo">This three-line function is a complete neuron.</span> The diagram below walks through the first email.

<figure class="nn-figure">
<svg viewBox="0 0 680 210" role="img" aria-label="Diagram of the neuron: the 8 links are multiplied by 0.5, the 9 words in capitals by 0.5, we add the bias of minus 6, the total is 2.5, it is above zero so the output is 1.">
  <g font-family="Poppins, sans-serif" font-size="13" fill="#f2f4f8">
    <rect x="10" y="30" width="150" height="54" rx="14" fill="none" stroke="rgba(255,255,255,0.25)"/>
    <text x="85" y="52" text-anchor="middle" fill="#8a93a6" font-size="11">links</text>
    <text x="85" y="73" text-anchor="middle" font-weight="700" font-size="17">8</text>
    <rect x="10" y="126" width="150" height="54" rx="14" fill="none" stroke="rgba(255,255,255,0.25)"/>
    <text x="85" y="148" text-anchor="middle" fill="#8a93a6" font-size="11">capitals</text>
    <text x="85" y="169" text-anchor="middle" font-weight="700" font-size="17">9</text>
    <path d="M160 57 L298 96" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/>
    <path d="M160 153 L298 114" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/>
    <text x="224" y="60" text-anchor="middle" font-weight="600">× 0.5</text>
    <text x="224" y="160" text-anchor="middle" font-weight="600">× 0.5</text>
    <circle cx="350" cy="105" r="52" fill="rgba(255,255,255,0.04)" stroke="#fff" stroke-width="1.5"/>
    <text x="350" y="90" text-anchor="middle" fill="#8a93a6" font-size="11">4 + 4.5</text>
    <text x="350" y="109" text-anchor="middle" fill="#8a93a6" font-size="11">bias − 6</text>
    <text x="350" y="132" text-anchor="middle" font-weight="700" font-size="17">2.5</text>
    <path d="M402 105 L452 105" stroke="#fff" stroke-width="2" opacity="0.7"/>
    <rect x="452" y="80" width="92" height="50" rx="25" fill="#fff"/>
    <text x="498" y="110" text-anchor="middle" fill="#0b0d12" font-weight="700">&gt; 0 ?</text>
    <path d="M544 105 L584 105" stroke="#fff" stroke-width="2" opacity="0.7"/>
    <text x="627" y="88" text-anchor="middle" fill="#8a93a6" font-size="11">output</text>
    <text x="627" y="128" text-anchor="middle" font-weight="700" font-size="40" fill="#ffb020">1</text>
  </g>
</svg>
<figcaption>The first email, worked out by hand.</figcaption>
</figure>

The two multipliers, `w1` and `w2`, are called **weights**. The higher a weight, the more its input counts in the decision. The bias sets the bar: at −6, the rest of the calculation has to go above 6 before the neuron answers 1. Try it. Change −6 to −10 in the block and run it again: the first answer drops to 0.

**Those two weights and that bias are our three knobs.** With 0.5, 0.5 and −6, the neuron got two emails right. But we have twenty, and a good setting has to work for all of them.

Let's set them by hand first, to get a feel for what the machine will have to do. On the graph, each dot is an email: orange diamonds are spam, blue circles aren't, and the orange area covers the emails the neuron calls spam. <span class="fluo">The goal is to get every diamond inside the orange area and every circle outside.</span> To begin with, the neuron only looks at links, and gets five emails wrong. There's no single right answer: several settings score twenty out of twenty.

<div data-nn="manual" data-title="Your turn: set the three knobs so that only spam falls in the orange area"></div>

You probably did what everyone does: move a slider, look at the score, and keep going the same way as long as it climbs. Along the way you can see that **the two weights rotate the boundary, while the bias shifts it** without changing its tilt. Training a network means automating that gesture.

<span><strong>You just set 3 knobs by hand.</strong> It takes 2,410 to read a digit, and billions for something like ChatGPT. Tuning that many knobs is what takes so much computing power.
<br /><br />When you get down to it, a neural network is a pretty dumb thing: you separate points in a space, adjusting knobs until the good ones land on one side and the bad ones on the other.
</span>
{: .nn-thread}

## The neuron learns to tune itself

We show the neuron the emails one at a time, and adjust its three knobs whenever it gets one wrong.
{: .nn-sub}

The trouble is that a program can't "look at the score". It needs a mechanical rule.

The one we'll use is nearly seventy years old, and it couldn't be simpler: <span class="fluo">show the neuron an email, and compare its answer with the truth</span>. There are three possible cases.

1. **Either** it's right, and we leave everything alone.
2. **Or** it let spam through: its total was too low, so we nudge all three knobs up.
3. **Or** it flagged a normal email: its total was too high, so we nudge them down.
{: .nn-steps .nn-cases}

How big is a nudge? Here, **each weight moves by a tenth of its input**. An email with ten links weighed ten times more in the total than an email with one, so its weight gets ten times the correction. And an input of zero can't have contributed to the mistake: its weight stays put.

Click "Next mistake" two or three times to watch a correction up close. The neuron jumps to the next email it gets wrong, and the boundary moves. After that, "Train" does the rest on its own.

<div data-nn="training" data-title="The machine sets the three knobs by itself"></div>

Showing the twenty emails once isn't enough. When we reach the end of the list, we go back to the first email, and each full lap is called a **pass**. It takes eleven of them before the neuron stops making mistakes. And the error count doesn't glide down: 13, 7, 7, 7, 6, 7, 9… That's normal. Fixing one email sometimes breaks another.

Now for the code: the same training, in Python. First the data, and a neuron whose three knobs are all at zero.

<div class="nn-py" data-id="data" data-title="Twenty emails, and a neuron that knows nothing yet"><textarea>
# (links, words in capitals, spam?)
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
print(errors, "errors out of", len(mails))
</textarea></div>

Eleven errors. No surprise there: every knob is at 0.0, so the neuron answers 0 to everything. Eleven of the twenty emails are spam, and it only gets the other nine right.

On to the training loop. It's actually two `for` loops, one inside the other. The inner one shows the twenty emails one by one: that's a pass. The outer one, `for epoch in range(1, 51)`, repeats the pass up to fifty times, and we leave it as soon as a pass ends without an error. The variable is called `epoch` because that's the usual name for a pass, the one you'll meet in all the docs.

The three cases from earlier boil down to a subtraction: `error` is 0 when the answer is right, 1 when the neuron let spam through, and −1 for a false alarm.

It's your turn again, with the three lines that adjust the knobs. <span class="fluo">They all follow the same formula, `knob += step * error * input`.</span> Once the code is complete, click "Explain line by line" and we'll go through it together.

<div class="nn-py" data-id="train" data-title="Training: adjusting the knobs after each mistake"><textarea>
w1, w2, bias = 0.0, 0.0, 0.0
step = 0.1

for epoch in range(1, 51):
    errors = 0
    for nb_links, nb_caps, spam in mails:
        error = spam - neuron(nb_links, nb_caps, w1, w2, bias)
        w1 += step * error * «nb_links|nb_caps~nb_caps is the input of w2. Each weight is corrected with its own input.|bias~The bias is not an input of the neuron.|?w1 is the weight of links. We correct it in proportion to its input. Which one is that?»
        w2 += step * error * «nb_caps|nb_links~nb_links was already used for w1. Here we're correcting the weight of capitals.|w2~We multiply by the input, not by the weight itself.|?Same question for w2, the weight of capitals: what is its input?»
        bias += step * «error|error * bias~The bias has no input. It moves by the error, and nothing else.|spam~spam is the right answer. What matters is the gap with the neuron's answer.|?The bias has no input. Besides step, what do we move it by?»
        errors += abs(error)
    print("Pass", epoch, ":", errors, "errors")
    if errors == 0:
        break

print("w1 =", round(w1, 2), " w2 =", round(w2, 2), " bias =", round(bias, 2))
</textarea><ol class="nn-walk" hidden><li data-from="w1, w2, bias = 0.0" data-to="step = 0.1">The three knobs start at zero. <code>step</code> sets the size of the corrections.</li><li data-from="for epoch">A pass means showing the twenty emails once. We allow ourselves fifty at most.</li><li data-from="for nb_links, nb_caps, spam">We take the emails one by one.</li><li data-from="error = spam">The neuron answers, and we compare with the truth. <code>error</code> is 0 if it's right, 1 if it let spam through, −1 for a false alarm.</li><li data-from="w1 += " data-to="bias += ">The correction. Each knob moves in the direction of the error, and each weight in proportion to its input. If <code>error</code> is 0, nothing moves.</li><li data-from="errors += abs">We count the errors in this pass.</li><li data-from="if errors == 0" data-to="break">A whole pass without an error: the neuron is tuned, we stop.</li></ol></div>

<div data-nn="result" data-cell="train"></div>

This program has a name, the **perceptron**, and it dates back to the late 1950s (we owe it to Frank Rosenblatt). The docs have a name for the `step` variable too: the *learning rate*.

The easiest way to understand what a line is for is to delete it and see what breaks. Let's try that twice.

First, delete `bias += step * error` and run it again. The training goes through its fifty passes and never gets there. Without a bias, the boundary has to go through the bottom left corner of the graph, and all it can do is pivot around that point.

Next, put the line back, go up one block and change `(1, 1, 0)` to `(1, 1, 1)`. You've just told the neuron that an email with hardly any links or capitals is spam. Run the training again: fifty passes, and still nothing. **A single mislabeled example out of twenty is enough to block everything.** <span class="fluo">Training is said to *converge* when the knobs end up settling on values that work.</span> Here it no longer converges: the knobs keep moving at every pass and never settle. That's why, with real data, people spend more time cleaning examples than writing code. Remember to click Restore before you move on.

With the original data, training stops at 0.1, 0.6 and −2.8. Remember `neuron`, the three-line function from the beginning? It hasn't changed. We just pass it those three values instead of 0.5, 0.5 and −6. **When people talk about a model, that's all they mean: this function, and the three numbers training came up with.** Notice that the weight on capitals is six times the weight on links, though nothing in the code suggests it. Don't read too much into that: several lines separate these twenty points, and the neuron kept the first one that worked.

We can now show it emails it has never seen.

<div class="nn-py" data-id="predict" data-title="The trained neuron answers for emails it has never seen"><textarea>
# A few links, capitals everywhere
print(neuron(6, 9, w1, w2, bias))

# Lots of links, hardly any capitals
print(neuron(9, 1, w1, w2, bias))
</textarea></div>

<span><strong>Still 3 knobs, but this time the machine set them alone</strong>, from twenty examples.</span>
{: .nn-thread}

## One neuron isn't enough

We give the neuron a more realistic problem, and it fails. Let's see why.
{: .nn-sub}

OK, I cheated a little. I picked those twenty emails so that a straight line could separate them. A real inbox is messier. A newsletter can hold ten links and be perfectly legitimate. An enthusiastic uncle can write everything in capitals without a single link. **Neither of them is spam: you need both signs at once.**

So I prepared forty emails that follow this rule: all the spam sits in the top right corner of the graph. Let's run the same neuron on them.

<div data-nn="training" data-set="corner" data-max="30" data-title="The same neuron, facing a problem no straight line can solve"></div>

Thirty passes, and no progress. A thousand wouldn't change anything. <span class="fluo">A neuron can only draw a straight line</span>, and fencing off a corner takes two. Wherever it puts its line, some emails end up on the wrong side.

This limit has been known for a long time. Marvin Minsky and Seymour Papert proved it in 1969 in a book, *Perceptrons*, which often gets the blame for the long loss of interest in neural networks that followed. Yet the solution is there on the graph: <span class="fluo">to draw two lines, you need two neurons</span>.

<span><strong>3 knobs aren't enough for this problem.</strong> It takes several neurons, and therefore more knobs.</span>
{: .nn-thread}

## The neuron learns to doubt

We replace the neuron's yes or no with a confidence between 0 and 1, and watch it walk down, step by step, to the right setting.
{: .nn-sub}

Before we connect neurons together, we need to fix a flaw I skipped over. Our neuron answers 0 or 1, with nothing in between. Whether it was off by a hair or by a mile, it gets the same correction. On its own, it copes. But several neurons in a row learn nothing that way.

So instead of a flat yes or no, the neuron will give a score between 0 and 1, like a percentage of certainty. Near 1, it's almost sure the email is spam. Near 0, almost sure it isn't.

To do that, we replace the `if` with a small function that squeezes any total between 0 and 1. Its name is scarier than what it does: it's the **sigmoid**, so called because its curve is shaped like an S.

<figure class="nn-figure">
<svg viewBox="0 0 640 250" role="img" aria-label="The sigmoid curve, shaped like an S. A total of minus 5 gives 0.01, a total of 0 gives 0.5, a total of 5 gives 0.99.">
  <g font-family="Poppins, sans-serif" font-size="12">
    <path d="M60 46 H580" stroke="rgba(255,255,255,0.18)" stroke-dasharray="4 5"/><path d="M60 196 H580" stroke="rgba(255,255,255,0.18)" stroke-dasharray="4 5"/>
    <path d="M320 36 V204" stroke="rgba(255,255,255,0.18)"/>
    <text x="50" y="50" text-anchor="end" fill="#8a93a6" font-size="11">1</text><text x="50" y="200" text-anchor="end" fill="#8a93a6" font-size="11">0</text>
    <polyline points="60.2,195.6 71.0,195.5 81.9,195.4 92.7,195.2 103.5,195.0 114.3,194.7 125.2,194.4 136.0,193.9 146.8,193.3 157.6,192.6 168.5,191.6 179.3,190.4 190.1,188.9 200.9,187.0 211.8,184.6 222.6,181.7 233.4,178.1 244.2,173.8 255.1,168.6 265.9,162.6 276.7,155.7 287.5,147.9 298.4,139.4 309.2,130.3 320.0,121.0 330.8,111.7 341.6,102.6 352.5,94.1 363.3,86.3 374.1,79.4 384.9,73.4 395.8,68.2 406.6,63.9 417.4,60.3 428.2,57.4 439.1,55.0 449.9,53.1 460.7,51.6 471.5,50.4 482.4,49.4 493.2,48.7 504.0,48.1 514.9,47.6 525.7,47.3 536.5,47.0 547.3,46.8 558.1,46.6 569.0,46.5 579.8,46.4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="103.5" cy="195.0" r="6" fill="#ffb020"/><text x="97.5" y="161.0" text-anchor="start" fill="#f2f4f8" font-weight="700" font-size="14">0.01</text><text x="97.5" y="178.0" text-anchor="start" fill="#8a93a6" font-size="11">"definitely not"</text>
    <circle cx="320.0" cy="121.0" r="6" fill="#ffb020"/><text x="334.0" y="127.0" text-anchor="start" fill="#f2f4f8" font-weight="700" font-size="14">0.5</text><text x="334.0" y="144.0" text-anchor="start" fill="#8a93a6" font-size="11">"I don't know"</text>
    <circle cx="536.5" cy="47.0" r="6" fill="#ffb020"/><text x="542.5" y="71.0" text-anchor="end" fill="#f2f4f8" font-weight="700" font-size="14">0.99</text><text x="542.5" y="88.0" text-anchor="end" fill="#8a93a6" font-size="11">"definitely"</text>
    <text x="103.5" y="226" text-anchor="middle" fill="#8a93a6" font-size="11">total −5</text><text x="320" y="226" text-anchor="middle" fill="#8a93a6" font-size="11">total 0</text><text x="536.5" y="226" text-anchor="middle" fill="#8a93a6" font-size="11">total 5</text>
    <text x="320" y="245" text-anchor="middle" fill="#5d667a" font-size="11">the total computed by the neuron →</text>
  </g>
</svg>
<figcaption>The sigmoid turns the neuron's total into an answer between 0 and 1.</figcaption>
</figure>

Read the curve from left to right. A very negative total gives an answer close to 0, a very positive one gives an answer close to 1, and in between it climbs smoothly. When the total is zero, the answer is 0.5, which you can read as "I don't know".

In Python, the sigmoid is a one-liner. I promise it's the only math formula we'll take apart.

<div class="nn-py" data-id="sigmoid" data-title="The sigmoid: any total becomes a number between 0 and 1"><textarea>
import math

def sigmoid(score):
    return 1 / (1 + math.exp(-score))

print(round(sigmoid(-5), 2), sigmoid(0), round(sigmoid(5), 2))
</textarea></div>

You don't have to memorize that line, but you can read it without doing any math. It computes "1 divided by 1 plus something". That something is `math.exp(-score)`: a number that's always positive, shrinks when the score goes up, and swells when it goes down. Its size decides everything.

- For a score of **5**, it's 0.007, next to nothing. We compute 1 / 1.007, which gives **0.99**.
- For a score of **0**, it's exactly 1. We compute 1 / 2, which gives **0.5**.
- For a score of **−5**, it's 148. We compute 1 / 149, which gives **0.01**.
{: .nn-rows}

Those are the three values the block prints, and the three dots on the diagram.

<span class="fluo">The neuron now answers with a confidence</span>: it says spam, and tells you whether it's 99% sure or 55% sure. Be careful, though: it can be 99% sure and still be wrong.

What about the training loop? It stays the same. The only difference is that `error` is no longer a whole number.

<div class="nn-py" data-id="soft" data-title="The same training, with nuanced answers"><textarea>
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

print("Capitals everywhere  :", round(soft_neuron(6, 9, s1, s2, s_bias), 2))
print("Links, no capitals   :", round(soft_neuron(9, 1, s1, s2, s_bias), 2))
print("Right in the middle  :", round(soft_neuron(5, 5, s1, s2, s_bias), 2))
</textarea></div>

When the neuron says 0.9 for an email that really is spam, the error is 0.1 and the knobs barely move. When it says 0.1 for that same email, the error is 0.9 and the correction is nine times stronger. **The bigger the error, the stronger the correction.**

This way of tuning the knobs has a scary name, **gradient descent**. Forget the name for a minute, and <span class="fluo">picture yourself walking down a hill in the fog</span>. You can't see the valley, but your feet can feel which way the ground slopes. You take a step down, and start again. Where it's steep, you take a big step. Where it's nearly flat, a small one, because the bottom isn't far.

Training does exactly that. The hill is the neuron's error: high when it's badly wrong, low when it's nearly right. To draw it, we keep a single knob, the weight on capitals, and plot the total error over the twenty emails for each value that knob can take. In the docs, this total error is called the *loss*.

<div data-nn="descent" data-title="A ball looking for the lowest point of the hill"></div>

The ball is the knob. It rolls down at each step, and the steeper the slope, the further it goes. <span class="fluo">"Gradient" is just the fancy word for that slope</span>, and "gradient descent" means "going down by following the slope".

In the code, the line `s2 += step * error * nb_caps` works out that slope without having to plot the curve. There's a mathematical proof behind the formula, and this is the one place in the article where I'm asking you to take my word for it (as I did myself).

Try the three step sizes. With the smallest, the ball still hasn't reached the bottom after sixty steps. With the largest, it jumps over the dip and bounces from one side to the other without ever settling. On a real network, you find the right size by trial and error, and I know of no method that spares you from it.

A real network has millions of knobs. Each one has its own slope, and they all go down at the same time.

<span>We still have only three knobs. What changed is the answer: instead of yes or no, the neuron gives a confidence between 0 and 1. <strong>That's what we were missing to connect several neurons together.</strong></span>
{: .nn-thread}

## Connecting neurons together

We link neurons into a network, and watch that network fold its boundary.
{: .nn-sub}

Back to our corner. Take one neuron that lights up when an email has a lot of links, and another that lights up when it has a lot of capitals. A third neuron receives their two answers, and says spam when both are lit.

<span class="fluo">Those three neurons are already a network.</span> The first two form the **hidden layer**. The word is misleading, because there's nothing secret about their answers: a `print` is all it takes to read them. What's missing is the answer key. For each email, the data says "spam" or "not spam", and that's the right answer for the output neuron. No column says what the two in the middle should have answered.

<figure class="nn-figure">
<svg viewBox="0 0 680 290" role="img" aria-label="Diagram of a network of three neurons. The two inputs, links and capitals, feed two hidden neurons: one lights up for lots of links, the other for lots of capitals. An output neuron receives both answers and says spam when both are active. The data provides the inputs and the right answer for the output, not what the hidden neurons should answer.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#f2f4f8">
    <rect x="232" y="34" width="136" height="204" rx="20" fill="rgba(255,176,32,0.06)" stroke="#ffb020" stroke-width="1.5" stroke-dasharray="6 6"/>
    <text x="300" y="22" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="13">hidden layer</text>
    <path d="M130 86 L258 86" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M130 86 L262 172" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M130 186 L262 100" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M130 186 L258 186" stroke="#fff" stroke-width="1.6" opacity="0.55"/>
    <path d="M342 86 L452 124" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M342 186 L452 148" stroke="#fff" stroke-width="1.6" opacity="0.55"/><path d="M536 136 L584 136" stroke="#fff" stroke-width="1.6" opacity="0.55"/>
    <rect x="10" y="62" width="120" height="48" rx="14" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="91" text-anchor="middle" font-weight="600">links</text>
    <rect x="10" y="162" width="120" height="48" rx="14" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="191" text-anchor="middle" font-weight="600">capitals</text>
    <circle cx="300" cy="86" r="42" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="300" y="82" text-anchor="middle" font-size="11">lots</text><text x="300" y="97" text-anchor="middle" font-size="11">of links?</text>
    <circle cx="300" cy="186" r="42" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="300" y="175" text-anchor="middle" font-size="11">lots</text><text x="300" y="190" text-anchor="middle" font-size="11">of</text><text x="300" y="205" text-anchor="middle" font-size="11">capitals?</text>
    <circle cx="494" cy="136" r="42" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="494" y="132" text-anchor="middle" font-size="11">both</text><text x="494" y="147" text-anchor="middle" font-size="11">at once?</text>
    <text x="632" y="142" text-anchor="middle" font-weight="700" font-size="17" fill="#ffb020">spam?</text>
    <text x="70" y="262" text-anchor="middle" fill="#f2f4f8" font-weight="700" font-size="12">provided by the data</text><text x="70" y="279" text-anchor="middle" fill="#8a93a6" font-size="11">8 links, 9 capitals</text>
    <text x="300" y="262" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="12">no answer key</text><text x="300" y="279" text-anchor="middle" fill="#ffb020" font-size="11">nothing says which answer is right</text>
    <text x="494" y="262" text-anchor="middle" fill="#f2f4f8" font-weight="700" font-size="12">answer key provided</text><text x="494" y="279" text-anchor="middle" fill="#8a93a6" font-size="11">"this email is spam"</text>
  </g>
</svg>
<figcaption>Three neurons connected together: two in the hidden layer, one at the output.</figcaption>
</figure>

Hidden neurons use a function that's even simpler than the sigmoid, `max(0, total)`. If the total is negative, the neuron returns zero, and we say it's off. Otherwise it returns its total. Libraries call this function <span class="fluo">**ReLU**</span>, short for *rectified linear unit*. <span class="fluo">That's a fancy name for a `max`.</span>

Each hidden neuron still draws a straight line. The output neuron combines those lines, and **the final boundary folds along each of them**, like a sheet of paper. Start the training to see the folds appear.

<div data-nn="network" data-title="A network learning: each hidden neuron adds a fold"></div>

This is the most important graph on the page. Take your time and play with it.

With a single hidden neuron, we're back to a straight line and the failure we just saw. With two, the network can cut out the corner, but doesn't always manage to. Click "New draw" a few times: the knobs start from random values, and some draws lead nowhere. In particular, a neuron can end up off for every email. From then on it gets no corrections at all, and stays off until the end. That's called a dead neuron.

This is why **you always plan for more neurons than strictly necessary**. With four or eight, enough of them stay active even if one dies.

Here, you can read the bare minimum off the graph: a corner is two straight lines, so two hidden neurons. On a real problem there's nothing left to draw, and nobody can work that number out in advance. You experiment: put plenty in, see if the network learns, and adjust.

Try the other datasets too. Circling an island or cutting up a checkerboard takes more folds: compare four hidden neurons with sixteen.

Before we get to the code, let's count the knobs in a network with four hidden neurons. A neuron is still the function from step 1: it receives numbers, multiplies each by a weight, adds everything up and adds its bias. **So it needs one weight per number it receives.** A hidden neuron receives two numbers, the links and the capitals. The output neuron receives four, the answers of the four hidden neurons.

<figure class="nn-figure">
<svg viewBox="0 0 680 424" role="img" aria-label="Counting the knobs on the network. On the left, two inputs, which are just numbers. In the middle, four hidden neurons. On the right, one output neuron. Each wire carries a weight: eight wires link the two inputs to the four hidden neurons, four wires link the hidden neurons to the output. Each neuron has a bias: four for the hidden neurons, one for the output. Eight plus four plus four plus one make seventeen knobs.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#f2f4f8">
    <text x="70" y="20" text-anchor="middle" font-weight="700" font-size="12.5">2 inputs</text><text x="70" y="37" text-anchor="middle" fill="#8a93a6" font-size="10.5">just numbers</text><text x="330" y="20" text-anchor="middle" font-weight="700" font-size="12.5">4 hidden neurons</text><text x="330" y="37" text-anchor="middle" fill="#8a93a6" font-size="10.5">each repeats the step 1 calculation</text><text x="570" y="20" text-anchor="middle" font-weight="700" font-size="12.5">1 output neuron</text><text x="570" y="37" text-anchor="middle" fill="#8a93a6" font-size="10.5">the same calculation</text>
    <path d="M120 160 L300 84" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 160 L300 160" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 160 L300 236" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 160 L300 312" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 84" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 160" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 236" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M120 236 L300 312" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 84 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 160 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 236 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><path d="M360 312 L532 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><circle cx="249.6" cy="105.3" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="160.0" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="214.7" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="269.4" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="126.6" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="181.3" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="236.0" r="5.5" fill="#ffd84d"/><circle cx="249.6" cy="290.7" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="118.2" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="171.4" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="224.6" r="5.5" fill="#ffd84d"/><circle cx="411.6" cy="277.8" r="5.5" fill="#ffd84d"/><rect x="20" y="138" width="100" height="44" rx="13" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="164" text-anchor="middle" font-weight="600">links</text><rect x="20" y="214" width="100" height="44" rx="13" fill="#0f1218" stroke="rgba(255,255,255,0.3)"/><text x="70" y="240" text-anchor="middle" font-weight="600">capitals</text><circle cx="330" cy="84" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="82" text-anchor="middle" font-size="10">neuron</text><circle cx="330" cy="97" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="330" cy="160" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="158" text-anchor="middle" font-size="10">neuron</text><circle cx="330" cy="173" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="330" cy="236" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="234" text-anchor="middle" font-size="10">neuron</text><circle cx="330" cy="249" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="330" cy="312" r="30" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="330" y="310" text-anchor="middle" font-size="10">neuron</text><circle cx="330" cy="325" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><circle cx="570" cy="198" r="38" fill="#0f1218" stroke="#fff" stroke-width="1.5"/><text x="570" y="195" text-anchor="middle" font-size="10.5">neuron</text><circle cx="570" cy="212" r="4.6" fill="none" stroke="#ffd84d" stroke-width="2.2"/><path d="M608 198 L628 198" stroke="#fff" stroke-width="1.3" opacity="0.4"/><text x="652" y="203" text-anchor="middle" font-weight="700" fill="#ffb020" font-size="13">spam?</text>
    <text x="212" y="368" text-anchor="middle" font-weight="700" font-size="15">8 weights</text><text x="212" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">8 wires</text>
    <text x="330" y="368" text-anchor="middle" font-weight="700" font-size="15">4 biases</text><text x="330" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">4 neurons</text>
    <text x="446" y="368" text-anchor="middle" font-weight="700" font-size="15">4 weights</text><text x="446" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">4 wires</text>
    <text x="570" y="368" text-anchor="middle" font-weight="700" font-size="15">1 bias</text><text x="570" y="384" text-anchor="middle" fill="#8a93a6" font-size="11">1 neuron</text>
    <text x="271" y="368" text-anchor="middle" fill="#8a93a6" font-size="15">+</text><text x="388" y="368" text-anchor="middle" fill="#8a93a6" font-size="15">+</text><text x="508" y="368" text-anchor="middle" fill="#8a93a6" font-size="15">+</text>
    <text x="646" y="369" text-anchor="middle" font-weight="700" font-size="17" fill="#ffb020">= 17</text>
    <circle cx="196.0" cy="412.0" r="5.5" fill="#ffd84d"/><text x="208" y="416" fill="#8a93a6" font-size="11">one weight, on each wire</text><circle cx="366" cy="412" r="5" fill="none" stroke="#ffd84d" stroke-width="2.2"/><text x="378" y="416" fill="#8a93a6" font-size="11">one bias, in each neuron</text>
  </g>
</svg>
<figcaption>Each circle is a neuron. It has one weight per incoming wire, and one bias. The output receives four wires, so it has four weights.</figcaption>
</figure>

<span><strong>We're up to 17 knobs.</strong> Now we need the code that tunes them.</span>
{: .nn-thread}

## When the network is wrong, who's to blame?

We share the error out among the neurons, and write a complete network in Python, with no library.
{: .nn-sub}

We still have to train this network. The output neuron is easy: we know the right answer. We compute its error and apply the usual rule, with the hidden neurons' answers as its inputs.

**For the hidden neurons, we don't know the right answer.** And with no right answer there's no error to compute, so no correction.

The trick is to share the output's error out among them. Think of **a team after a bad decision**. <span class="fluo">The output neuron decided by listening to each of its colleagues more or less closely, and how closely is exactly what the weight says.</span> A hidden neuron it listened to a lot takes a large share of the error, one it barely listened to takes a small share, and one that was off, and said nothing, takes none.

<figure class="nn-figure">
<svg viewBox="0 0 640 250" role="img" aria-label="The output neuron was off by 0.6. The hidden neuron it listened to closely, with weight 0.9, takes a share of 0.54. The one it hardly listened to, with weight 0.2, takes 0.12. The neuron that was off takes nothing.">
  <g font-family="Poppins, sans-serif" font-size="12">
    <circle cx="172" cy="60" r="29" fill="rgba(255,255,255,0.05)" stroke="#fff" stroke-width="1.5" /><text x="172" y="64" text-anchor="middle" fill="#f2f4f8" font-size="9.5">loud</text><path d="M476 125 C 380 125, 300 60, 203 60" fill="none" stroke="#ffb020" stroke-width="9" stroke-linecap="round" opacity="0.9" /><text x="78" y="56" text-anchor="middle" fill="#8a93a6" font-size="11">weight 0.9</text><text x="78" y="73" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="13">share 0.54</text><circle cx="172" cy="125" r="29" fill="rgba(255,255,255,0.05)" stroke="#fff" stroke-width="1.5" /><text x="172" y="129" text-anchor="middle" fill="#f2f4f8" font-size="9.5">quiet</text><path d="M476 125 C 380 125, 300 125, 203 125" fill="none" stroke="#ffb020" stroke-width="2.5" stroke-linecap="round" opacity="0.9" /><text x="78" y="121" text-anchor="middle" fill="#8a93a6" font-size="11">weight 0.2</text><text x="78" y="138" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="13">share 0.12</text><circle cx="172" cy="190" r="29" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="172" y="194" text-anchor="middle" fill="#5d667a" font-size="9.5">off</text><path d="M476 125 C 380 125, 300 190, 203 190" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1" stroke-linecap="round" opacity="1" stroke-dasharray="3 6"/><text x="78" y="186" text-anchor="middle" fill="#8a93a6" font-size="11">weight 0.7</text><text x="78" y="203" text-anchor="middle" fill="#5d667a" font-weight="700" font-size="13">share 0</text>
    <circle cx="510" cy="125" r="34" fill="rgba(255,176,32,0.14)" stroke="#ffb020" stroke-width="2"/>
    <text x="510" y="121" text-anchor="middle" fill="#8a93a6" font-size="11">error</text>
    <text x="510" y="140" text-anchor="middle" fill="#ffb020" font-weight="700" font-size="17">0.6</text>
    <text x="510" y="184" text-anchor="middle" fill="#8a93a6" font-size="11">output neuron</text>
    <text x="330" y="236" text-anchor="middle" fill="#8a93a6" font-size="11">share = error × weight, or zero if the neuron was off</text>
  </g>
</svg>
<figcaption>The output's error is shared out among the hidden neurons.</figcaption>
</figure>

In Python, a hidden neuron's share looks like this:

```python
blame = error * w_out[j] if hidden[j] > 0 else 0
```

Once we know that share, we correct the hidden neuron with the rule we've used from the start, and each of its knobs moves by `step * blame * input`.

<span class="fluo">The error travels backwards, along the same connections, multiplied by the same weights.</span> This technique is called **backpropagation**, and it's what brought the field back to life in the mid-1980s. In a network with ten layers, you share the error out ten times, from the output back to the input.

Here are the forty emails, and a network with four hidden neurons, hence seventeen knobs. The block is longer than the previous ones, but don't panic, there's nothing new in it: lists, `for` loops, and the calculation from our very first neuron, repeated for each one. Here too, "Explain line by line" walks you through it.

Three lines deserve a word.

- **`random.uniform(-1, 1)`**: the knobs start from random values. If they were all zero, the four hidden neurons would be off, and none of their knobs would ever move.
- **`random.seed(1)`**: <strong>a computer doesn't really draw at random, it unrolls a sequence of numbers from a starting point called the <em>seed</em>.</strong> By setting it to 1, you get the same draw as me, and so the same results as in the article.
- **`/ 10`**: the inputs are divided by 10, because a network learns better with numbers between 0 and 1.
{: .nn-rows}

<div class="nn-py" data-id="netdef" data-title="A network with four hidden neurons, before training"><textarea>
import random
random.seed(1)

all_mails = [
    (3, 9, 0), (8, 2, 0), (7, 10, 1), (9, 1, 0), (9, 0, 0), (7, 4, 0), (8, 3, 0), (3, 7, 0),
    (8, 8, 1), (7, 6, 1), (10, 2, 0), (3, 10, 0), (2, 8, 0), (6, 0, 0), (10, 1, 0), (2, 9, 0),
    (0, 4, 0), (4, 7, 0), (9, 6, 1), (6, 6, 1), (9, 7, 1), (3, 4, 0), (6, 10, 1), (4, 6, 0),
    (8, 6, 1), (8, 9, 1), (6, 9, 1), (10, 0, 0), (4, 9, 0), (9, 9, 1), (1, 10, 0), (9, 4, 0),
    (10, 7, 1), (1, 6, 0), (6, 1, 0), (0, 9, 0), (4, 8, 0), (0, 3, 0), (4, 2, 0), (7, 8, 1),
]

HIDDEN = 4   # the number of hidden neurons

# Each hidden neuron: two weights and a bias, like our first neuron
w_hidden = []
b_hidden = []
for j in range(HIDDEN):
    w_hidden.append([random.uniform(-1, 1), random.uniform(-1, 1)])
    b_hidden.append(0.0)

# The output neuron: one weight per hidden neuron, and a bias
w_out = []
for j in range(HIDDEN):
    w_out.append(random.uniform(-1, 1))
b_out = 0.0

def forward(nb_links, nb_caps):
    x = [nb_links / 10, nb_caps / 10]

    # 1. Each hidden neuron does its calculation
    hidden = []
    for j in range(HIDDEN):
        total = x[0] * w_hidden[j][0] + x[1] * w_hidden[j][1] + b_hidden[j]
        hidden.append(max(0.0, total))

    # 2. The output neuron does its own, from their answers
    total = 0.0
    for j in range(HIDDEN):
        total += hidden[j] * w_out[j]
    out = sigmoid(total + b_out)

    return x, hidden, out

def predict(nb_links, nb_caps):
    return forward(nb_links, nb_caps)[2]

print("Before training, email (8, 9):", round(predict(8, 9), 2))
</textarea><ol class="nn-walk" hidden><li data-from="all_mails = [" data-to="(10, 7, 1)">The forty emails, in the same shape as before: links, capitals, spam or not.</li><li data-from="HIDDEN = 4">Four hidden neurons. You'll be able to change that number.</li><li data-from="w_hidden = []" data-to="b_hidden.append">Each hidden neuron gets two random weights and a bias of zero. Those are our three knobs from the beginning, four times over.</li><li data-from="w_out = []" data-to="b_out = 0.0">The output neuron listens to the four hidden neurons: it needs a weight for each, plus its bias. That makes seventeen knobs.</li><li data-from="x = [nb_links">We bring both inputs down to between 0 and 1.</li><li data-from="hidden = []" data-to="hidden.append">Each hidden neuron does the calculation you already know. <code>max(0.0, total)</code> switches it off when its total is negative.</li><li data-from="total = 0.0" data-to="out = sigmoid">The output neuron does the same calculation, except that its inputs are the hidden neurons' answers. The sigmoid turns it into a confidence between 0 and 1.</li><li data-from="return x, hidden, out">We return the intermediate values too, because training will need them.</li></ol></div>

Now the training. You get to place the error sharing: there are three blanks to fill in.

<div class="nn-py" data-id="net" data-title="Training the network, with the error shared out"><textarea>
step = 0.3

for epoch in range(1, 201):
    errors = 0
    for nb_links, nb_caps, spam in all_mails:
        x, hidden, out = forward(nb_links, nb_caps)
        error = spam - out
        for j in range(HIDDEN):
            blame = error * «w_out[j]|hidden[j]~hidden[j] is what the neuron answered. Its share depends on how closely the output listened to it, so on the weight.|step~step sets the size of the corrections, not how the error is shared.|?The share of hidden neuron j depends on how closely the output listened to it. Which variable holds that?» if hidden[j] > 0 else «0|error~A neuron that was off said nothing. It takes no share of the error.|1~A neuron that was off said nothing. Its share is zero.|?And if the hidden neuron was off, what share of the error does it get?»
            w_out[j] += step * error * hidden[j]
            w_hidden[j][0] += step * «blame|error~error is the output's error. The hidden neuron only carries its share.|out~out is the network's answer, not an error.|?The hidden neuron is corrected with its own share of the error, which we just computed. What is it called?» * x[0]
            w_hidden[j][1] += step * blame * x[1]
            b_hidden[j] += step * blame
        b_out += step * error
        errors += round(out) != spam
    print("Pass", epoch, ":", errors, "errors")
    if errors == 0:
        break

print("After training, email (8, 9):", round(predict(8, 9), 2))
print("Ten links, no capitals (10, 0):", round(predict(10, 0), 2))
</textarea><ol class="nn-walk" hidden><li data-from="for epoch">Same loop as with a single neuron: passes, and all the emails in each pass.</li><li data-from="x, hidden, out = forward" data-to="error = spam - out">The network answers, and we measure the output's error. It's the only error we can compute directly.</li><li data-from="blame = ">The share of hidden neuron number <code>j</code>: the output's error, multiplied by how closely the output listened to it. Zero if it was off.</li><li data-from="w_out[j] +=">The output neuron is corrected with the same old rule. Its input, here, is the hidden neuron's answer.</li><li data-from="w_hidden[j][0] +=" data-to="b_hidden[j] +=">The hidden neuron is corrected with the same rule, using its share <code>blame</code> in place of the error.</li><li data-from="b_out += ">The output's bias, as before.</li><li data-from="errors += round" data-to="break">We count the misclassified emails, and stop as soon as there are none left.</li></ol></div>

<div data-nn="result" data-cell="net" data-kind="grid" data-files="all_mails"></div>

**The network cuts out the corner in twelve passes, with no library at all.** The graph is drawn by calling your own `predict` function, and it updates if you change the code.

Those twelve passes hang by a thread, as three experiments will show. Go up one block, set `HIDDEN` to 1 and run the training again. It goes through two hundred passes for nothing, since we're back to a straight line.

Set it back to 4, then change `random.seed(1)` to `random.seed(4)`. A different seed means a different random draw for the knobs. With seed 4, the network runs its two hundred passes and still gets four emails wrong. Neither the code nor the data moved: **only the starting point changed**. It's the "New draw" button from step 5, and the article uses seed 1 for one reason: it works.

Finally, go back to `random.seed(1)` and remove both `/ 10` in `forward`. The network stops learning altogether. With inputs ten times larger, the first corrections are ten times too strong, and switch the hidden neurons off for good.

<span><strong>All 17 knobs are tuned by Python you completed yourself.</strong> What comes next uses the same code, with more neurons.</span>
{: .nn-thread}

## The network reads your digits

We scale up the same network, train it on 1,500 handwritten digits, and it reads yours.
{: .nn-sub}

So far we've had two inputs, because two fit on a graph. But the network works just as well with 64. An image of 8 by 8 pixels in shades of gray is 64 numbers, and we can feed them in as they are.

The examples come from a [dataset](https://archive.ics.uci.edu/dataset/80/optical+recognition+of+handwritten+digits) put together in 1998 by E. Alpaydin and C. Kaynak, and released under the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license. I use 1,797 handwritten digits from it, each with the digit the person meant to write. Here are twenty of them.

<div data-nn="samples" data-src="/assets/data/digits.csv" data-title="Twenty of the 1,797 digits used as examples"></div>

These images are blurry, and yet you read them without thinking. Now try to imagine the function that would tell a 3 from an 8 out of 64 shades of gray, one `if` at a time. **For this kind of problem, it's easier to supply examples than to write rules.**

With 64 inputs and dozens of neurons, hand-written loops become long and slow. So we'll use [numpy](https://numpy.org/doc/stable/), a library that does the same multiplications and additions on whole arrays. The next block loads the data and shows one image the way the network receives it.

<div class="nn-py" data-id="load" data-title="Loading 1,797 handwritten digits" data-files="/assets/data/digits.csv"><textarea>
import numpy as np

data = np.loadtxt("digits.csv", delimiter=",")
images = data[:, :64] / 16        # 64 pixels per image, scaled to between 0 and 1
labels = data[:, 64].astype(int)  # the expected digit
print(images.shape[0], "images of", images.shape[1], "pixels")

# The first image, drawn with characters: the more ink in a pixel, the denser the character
for row in images[0].reshape(8, 8):
    line = ""
    for pixel in row:
        line += " .:*#"[int(pixel * 4)] * 2
    print(line)
print("Expected digit:", labels[0])
</textarea></div>

The network keeps the same shape, with one hidden layer between the inputs and the output. It has 64 inputs, 32 hidden neurons and 10 outputs. Add up the weights and the biases, and you get the 2,410 knobs from the beginning.

**Only one thing changes compared with the email network: the output.** Until now the network answered a yes or no question, spam or not, and one output neuron was enough. Here it has to choose between ten digits. It needs ten output neurons, one per digit, each giving its confidence.

If we kept a sigmoid on each of them, every neuron would answer in its own corner. The network could say "a 3, 90%" and "an 8, 85%" for the same image, even though there's only one digit in it.

<span class="fluo">So we replace the ten sigmoids with a split: the ten neurons share 100% of confidence between them.</span> The highest total takes the biggest share, and the others split what's left. The answer becomes readable, for example "a 3 at 92%, an 8 at 5%", and that's what the black box at the top of the page displays. This split is called **softmax**, and it takes two lines of code.

The rest is what you wrote in step 6, in a more compact form. Four bits of notation are new.

- **`x @ W1`**: the at sign is a Python operator that numpy uses to do, for all the neurons at once, the "multiply each input by its weight, then add everything up". **It replaces your `for` loops.** `W1` is the array that holds all the weights of the hidden layer.
- **`np.maximum(0, ...)`**: the hidden neurons' `max(0, total)`, applied to a whole array.
- **`blame`**: the error sharing, computed for all the hidden neurons at once.
- **`/ 20`**: the network corrects its knobs after each bundle of 20 images, called a *batch*, rather than after every image. The corrections are smoother.
{: .nn-rows}

The code is split into four blocks, to run in order. Each one has its "Explain line by line" button.

First we set 297 images aside. The network won't see them during training: they're there to grade it, to check that what we built also works on these images.

<div class="nn-py" data-id="split" data-title="We set 297 images aside"><textarea>
train_x, train_y = images[:1500], labels[:1500]
test_x, test_y = images[1500:], labels[1500:]
print(len(train_x), "images to learn from,", len(test_x), "for the grade")
</textarea><ol class="nn-walk" hidden><li data-from="train_x, train_y" data-to="test_x, test_y">1,500 images to learn from, and the last 297 set aside for the final grade.</li></ol></div>

Then we create the knobs, stored in four arrays and drawn at random, as in step 6.

<div class="nn-py" data-id="weights" data-title="The 2,410 knobs, drawn at random"><textarea>
rng = np.random.default_rng(0)
W1 = rng.normal(0, 0.1, (64, 32))   # from 64 pixels to 32 hidden neurons
b1 = np.zeros(32)
W2 = rng.normal(0, 0.1, (32, 10))   # from 32 hidden neurons to 10 outputs
b2 = np.zeros(10)
print(W1.size + b1.size + W2.size + b2.size, "knobs")
</textarea><ol class="nn-walk" hidden><li data-from="W1 = rng" data-to="b2 = np.zeros">The knobs, stored in four arrays. 64 × 32 weights and 32 biases for the hidden layer, 32 × 10 weights and 10 biases for the output: 2,410 in all.</li></ol></div>

Next come the functions that make the network answer. It hasn't learned anything yet, so it's guessing: with ten possible digits, it's right about one time in ten.

<div class="nn-py" data-id="forward" data-title="The network answers, before learning anything"><textarea>
def softmax(scores):
    exp = np.exp(scores - scores.max(axis=1, keepdims=True))
    return exp / exp.sum(axis=1, keepdims=True)

def forward(x):
    hidden = np.maximum(0, x @ W1 + b1)   # the hidden layer
    probs = softmax(hidden @ W2 + b2)     # ten percentages per image
    return hidden, probs

def accuracy(x, y):
    guesses = forward(x)[1].argmax(axis=1)   # the most likely digit
    return round(100 * (guesses == y).mean())

print("Before training:", accuracy(test_x, test_y), "% on unseen images")
</textarea><ol class="nn-walk" hidden><li data-from="def softmax" data-to="return exp / exp.sum">Softmax turns ten totals into ten percentages. You don't need to remember these two lines.</li><li data-from="def forward" data-to="return hidden, probs">The same calculation as before, for a whole bundle of images. <code>x @ W1</code> does every multiplication and every addition of the hidden layer.</li><li data-from="def accuracy" data-to="return round">The grade: out of a hundred images, how often the digit judged most likely is the right one.</li></ol></div>

And finally, the training. It's the loop from step 6, in bundles of 20 images.

<div class="nn-py" data-id="digits" data-title="Training the network that reads digits" data-reset="weights"><textarea>
step = 0.3

for epoch in range(1, 31):
    for start in range(0, 1500, 20):
        x = train_x[start:start + 20]
        y = train_y[start:start + 20]
        hidden, probs = forward(x)

        expected = np.eye(10)[y]             # a 1 in the slot of the right digit
        error = expected - probs
        blame = (error @ W2.T) * (hidden > 0)

        W2 += step * hidden.T @ error / 20
        b2 += step * error.mean(axis=0)
        W1 += step * x.T @ blame / 20
        b1 += step * blame.mean(axis=0)
    if epoch % 5 == 0:
        print("Pass", epoch, ":", accuracy(train_x, train_y), "% on seen images,",
              accuracy(test_x, test_y), "% on the others")
</textarea><ol class="nn-walk" hidden><li data-from="for start in range" data-to="hidden, probs = forward(x)">We move forward in bundles of 20 images, and the network answers for each one.</li><li data-from="expected = np.eye" data-to="error = expected">The error, as always: what we expected minus what it answered. There are simply ten outputs instead of one.</li><li data-from="blame = (error">Sharing the error among the 32 hidden neurons. <code>(hidden &gt; 0)</code> zeroes the share of those that were off.</li><li data-from="W2 += step" data-to="b1 += step">The usual correction, <code>step * error * input</code>, averaged over the 20 images of the bundle.</li><li data-from="if epoch % 5" data-to="accuracy(test_x">Every five passes, we print both grades.</li></ol></div>

The last line shows two scores: 99% on the images the network has seen thirty times, 90% on those it's discovering. It loses nine points, and there are two possible reasons.

The first is that it learned by heart some details of its 1,500 training images that are useless anywhere else. That's called **overfitting**. It's the student who knows all the past exam papers by heart, and freezes in front of a new question.

The second is that the images we set aside don't quite look like the others. I took the last 297 in the file, without shuffling. To see what difference it makes, replace the first two lines of the "We set 297 images aside" block with the ones below, which pick images at random, then run the training again.

```python
order = np.random.default_rng(0).permutation(1797)
train_x, train_y = images[order[:1500]], labels[order[:1500]]
test_x, test_y = images[order[1500:]], labels[order[1500:]]
```

The score on unseen images goes up to 98%. The code is the same, and the network still has 1,500 images to learn from. So in our case, the second reason does most of the damage. I think the images in the file are sorted by person, so that at the end the network runs into handwriting it has never met, but I haven't checked. I kept the split that gives 90%, since it's closer to what awaits you with your own handwriting. Click Restore before you move on.

<span class="fluo">The only score that matters is the one you measure on data the model has never seen.</span> That's what the 297 images were for.

One harder test remains: your own handwriting, which the network has never come across. The box below is the one from the top of the page, this time wired to the network you just trained.

<div data-nn="draw" data-cell="digits" data-title="Draw a digit: this time, your own network answers"></div>

Your drawing is shrunk to 64 numbers, then handed to the `forward` function from the block above. Change the number of hidden neurons or the number of passes, run it again, and draw another one.

<details class="nn-full" markdown="1">
<summary>The complete code for this step, ready to copy and paste</summary>

```python
import numpy as np

data = np.loadtxt("digits.csv", delimiter=",")
images = data[:, :64] / 16        # 64 pixels per image, scaled to between 0 and 1
labels = data[:, 64].astype(int)  # the expected digit

train_x, train_y = images[:1500], labels[:1500]
test_x, test_y = images[1500:], labels[1500:]

rng = np.random.default_rng(0)
W1 = rng.normal(0, 0.1, (64, 32))   # from 64 pixels to 32 hidden neurons
b1 = np.zeros(32)
W2 = rng.normal(0, 0.1, (32, 10))   # from 32 hidden neurons to 10 outputs
b2 = np.zeros(10)

def softmax(scores):
    exp = np.exp(scores - scores.max(axis=1, keepdims=True))
    return exp / exp.sum(axis=1, keepdims=True)

def forward(x):
    hidden = np.maximum(0, x @ W1 + b1)   # the hidden layer
    probs = softmax(hidden @ W2 + b2)     # ten percentages per image
    return hidden, probs

def accuracy(x, y):
    guesses = forward(x)[1].argmax(axis=1)   # the most likely digit
    return round(100 * (guesses == y).mean())

step = 0.3

for epoch in range(1, 31):
    for start in range(0, 1500, 20):
        x = train_x[start:start + 20]
        y = train_y[start:start + 20]
        hidden, probs = forward(x)

        expected = np.eye(10)[y]             # a 1 in the slot of the right digit
        error = expected - probs
        blame = (error @ W2.T) * (hidden > 0)

        W2 += step * hidden.T @ error / 20
        b2 += step * error.mean(axis=0)
        W1 += step * x.T @ blame / 20
        b1 += step * blame.mean(axis=0)
    if epoch % 5 == 0:
        print("Pass", epoch, ":", accuracy(train_x, train_y), "% on seen images,",
              accuracy(test_x, test_y), "% on the others")
```

To run it on your machine, you need numpy (`pip install numpy`) and the file [digits.csv](/assets/data/digits.csv) in the same folder.

</details>

You'll find that it makes more mistakes than the one at the top of the page. Yet both have the same code and the same number of knobs. The one at the top has seen more examples: each image was shown to it several times, slightly shifted or slightly tilted. **The code is the same, there are just more examples**, and that's enough to make the network more tolerant of unfamiliar handwriting.

When it gets one wrong, look at the little 8 by 8 image next to its answer. That's all it receives, and quite often you'd hesitate too.

Some handwriting gives it trouble whatever you do. A 1 with a bar at the bottom is often taken for a 2, probably because the people who supplied the examples didn't write it that way. **The network only knows what its examples contain.**

<span><strong>2,410 knobs, tuned by thirty lines of Python</strong>, can now read your handwriting.</span>
{: .nn-thread}

## Making it all simpler with a library

We rewrite the digit network with PyTorch, and find everything we did by hand inside its few lines.
{: .nn-sub}

Until now you've written everything by hand: the multiplications, the error sharing, the knob corrections. That was on purpose, to see what each line does. **In real life, nobody does that.** You leave those calculations to a library, usually [PyTorch](https://docs.pytorch.org/docs/stable/), and keep only the decisions: how many neurons, how many passes, what step size.

The four blocks below don't run on this page, because PyTorch is too heavy for a browser. Put end to end, they form a complete script for the network from step 7, which you can run on your machine. Let's read them one at a time.

The first block loads the data. It's the same `digits.csv` as in step 7: 1,797 lines, each with 64 pixels followed by the expected digit. The only newcomer is `torch.tensor`: PyTorch doesn't work on numpy arrays but on its own, called *tensors*, and needs to be told what type of numbers they hold.

```python
import numpy as np
import torch
from torch import nn

data = np.loadtxt("digits.csv", delimiter=",")
images = torch.tensor(data[:, :64] / 16, dtype=torch.float32)   # 64 pixels per image, between 0 and 1
labels = torch.tensor(data[:, 64], dtype=torch.long)            # the expected digit

train_x, train_y = images[:1500], labels[:1500]   # 1,500 images for training
test_x, test_y = images[1500:], labels[1500:]     # 297 images set aside
```

The second block builds the network.

```python
torch.manual_seed(0)   # the seed, like random.seed in step 6

model = nn.Sequential(
    nn.Linear(64, 32),
    nn.ReLU(),
    nn.Linear(32, 10),
)
```

`nn.Sequential` chains stages together, in the order the numbers go through them.

- **`nn.Linear(64, 32)`**: a layer of 32 neurons, each receiving 64 inputs. It creates and stores the 64 × 32 weights and 32 biases for you, the ones we called `W1` and `b1`, and starts them at random values.
- **`nn.ReLU()`**: the hidden neurons' `max(0, total)`.
- **`nn.Linear(32, 10)`**: the output layer, ten neurons listening to the 32 hidden ones. Those are our `W2` and `b2`.
{: .nn-rows}

One question remains: where do the 64, the 32 and the 10 come from, and how would you find them for another problem? Two of these numbers are dictated by the data, and only one is up to you.

- **64**: dictated. An image is 8 by 8 pixels, so 64 input numbers.
- **10**: dictated. There are ten possible digits, so ten outputs.
- **32**: your choice. It's the number of hidden neurons. The only constraint is that it has to be the same on both lines, since what comes out of the first layer goes into the second.
{: .nn-rows}

Does it matter if you get one wrong? With a dictated number, you'll know right away: write 60 instead of 64, or let the two 32s differ, and PyTorch stops with a dimension error. With the number you choose, nothing breaks, the network just learns more or less well. The one from step 7 recognizes 79% of unseen images with 4 hidden neurons, 90% with 32 and 91% with 64. **You try, you look at the score, and you keep what works.**

<span class="fluo">Those three lines replace the creation of the knobs and the `forward` function.</span> Softmax is missing, but it's waiting in the next block.

The third block trains the network, on the `train_x` and `train_y` from the first block.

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

The two `for` loops are yours: thirty passes, in bundles of twenty images. Everything else fits in four lines.

The diagram takes up this block. The two loops are the two frames, and each line sits across from what you had written by hand.

<figure class="nn-figure">
<svg viewBox="0 0 720 452" role="img" aria-label="The PyTorch training block drawn as two nested frames. The outer frame is the loop of 30 passes. The inner frame is the loop of 75 bundles of 20 images. Inside, five lines: take 20 images, the network answers and we measure its error, clear the previous sharing, share the error, turn each knob a little. In all, 2,250 corrections.">
  <g font-family="Poppins, sans-serif" font-size="12" fill="#f2f4f8">
    <rect x="10" y="10" width="700" height="432" rx="18" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
    <text x="28" y="39" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="14" font-weight="700">for epoch in range(30):</text><text x="692" y="39" text-anchor="end" font-size="12" font-weight="700">↻ 30 passes over the 1,500 images</text>
    <rect x="40" y="56" width="654" height="344" rx="14" fill="rgba(255,176,32,0.05)" stroke="#ffb020" stroke-width="1.5"/>
    <text x="58" y="84" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="14" font-weight="700">for start in range(0, 1500, 20):</text><text x="676" y="84" text-anchor="end" font-size="12" font-weight="700" fill="#ffb020">↻ 75 bundles of 20 images per pass</text>
    <rect x="70" y="100" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="121" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">x = train_x[start:start + 20]    y = train_y[start:start + 20]</text><text x="86" y="140" font-size="12" fill="#f2f4f8">We take the next 20 images, and their 20 right digits.</text>
    <rect x="70" y="158" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="179" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">loss = loss_fn(model(x), y)</text><text x="86" y="198" font-size="12" fill="#f2f4f8">The network answers, and we measure its error.</text><text x="664" y="177" text-anchor="end" font-size="10.5" fill="#8a93a6">by hand, it was</text><text x="664" y="195" text-anchor="end" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11" fill="#c5cbd8">forward(x), then expected - probs</text>
    <rect x="70" y="216" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="237" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">optimizer.zero_grad()</text><text x="86" y="256" font-size="12" fill="#f2f4f8">We clear the sharing from the previous bundle.</text>
    <rect x="70" y="274" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="295" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">loss.backward()</text><text x="86" y="314" font-size="12" fill="#f2f4f8">We share the error among all the knobs.</text><text x="664" y="293" text-anchor="end" font-size="10.5" fill="#8a93a6">by hand, it was</text><text x="664" y="311" text-anchor="end" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11" fill="#c5cbd8">blame = (error @ W2.T) * (hidden &gt; 0)</text>
    <rect x="70" y="332" width="608" height="50" rx="10" fill="rgba(255,255,255,0.06)"/><text x="86" y="353" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" font-weight="700" fill="#ffb020" xml:space="preserve">optimizer.step()</text><text x="86" y="372" font-size="12" fill="#f2f4f8">We turn each knob a little.</text><text x="664" y="351" text-anchor="end" font-size="10.5" fill="#8a93a6">by hand, it was</text><text x="664" y="369" text-anchor="end" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11" fill="#c5cbd8">W1 += step * x.T @ blame / 20</text>
    <text x="360" y="426" text-anchor="middle" font-size="13"><tspan font-weight="700">30 passes × 75 bundles = 2,250 corrections</tspan><tspan fill="#8a93a6"> of the 2,410 knobs</tspan></text>
  </g>
</svg>
<figcaption>The training block: two loops, and five lines inside.</figcaption>
</figure>

- **`loss = loss_fn(model(x), y)`**: `model(x)` makes the network answer, it's our `forward`. `loss_fn` compares its answers with the right digits and boils them down to a single number, the error for that bundle. It's the *loss* from step 4, the height of the hill. `CrossEntropyLoss` also applies softmax, which is why it was missing from the previous block.
- **`loss.backward()`**: the error sharing from step 6. PyTorch goes back through the network from output to input and works out, for each knob, which way to turn it and by how much.
- **`optimizer.step()`**: the correction. Each knob moves by `lr` times what `backward` just computed. `lr`, for *learning rate*, is our `step`, and `SGD` is the name libraries give to gradient descent.
- **`optimizer.zero_grad()`**: PyTorch remembers the calculations from the previous bundle. This line clears them before moving on to the next.
{: .nn-rows}

Same question for the numbers in this block. Again, only one is dictated.

- **1500**: dictated, it's the number of images we have for training.
- **20**: the bundle size, your choice. With small bundles the network corrects itself more often, but each correction is rougher. You'll often see 16, 32 or 64.
- **30**: the number of passes, your choice. You watch the score on unseen images, and stop when it no longer climbs. In step 7 it was 85% after 5 passes, 89% after 20 and 90% after 30.
- **`lr=0.3`**: the step size, your choice. It's the ball from step 4: too small and it doesn't reach the bottom, too large and it bounces.
{: .nn-rows}

These numbers you choose have a name, **hyperparameters**. <span class="fluo">Nobody calculates them: you start from a common value, run the training, look at the score, and adjust.</span> Getting it wrong costs you one more training run, so a few seconds here. On a large model, the same trial and error is counted in hours of graphics card, which is why people start small.

I took a shortcut here: I compared settings on the 297 images, the very ones that give the final grade. If you keep picking the setting that suits them best, the grade ends up too flattering. Normally you cut the data in three: one part to learn from, one to choose the settings (the *validation* set), and a last one you look at only once, at the very end.

The last block grades the network on the 297 images it has never seen, as in step 7.

```python
guesses = model(test_x).argmax(dim=1)   # for each image, the most likely digit
score = (guesses == test_y).float().mean().item()
print(round(100 * score), "% on unseen images")
```

On my machine it prints 90%, the same score as the hand-written code.

To run it on yours, you need Python, then three steps.

1. Install both libraries with `pip install torch numpy`. PyTorch is big, so the download takes a few minutes.
2. Download [digits.csv](/assets/data/digits.csv) and [the complete script](/assets/data/network_pytorch.py), and put them in the same folder.
3. In that folder, run `python network_pytorch.py`.
{: .nn-steps}

**The whole point of the library is `backward()`.** You wrote the error sharing by hand, for a single hidden layer. PyTorch works it out on its own, for two layers or two hundred, and can run it on a graphics card.

<span><strong>Still 2,410 knobs</strong>, but you only write the decisions now. The library does the calculations.</span>
{: .nn-thread}

## So what about ChatGPT?

We look at what changes, and what doesn't, when you go up to billions of knobs.
{: .nn-sub}

The model behind ChatGPT has billions of knobs instead of 2,410, and its neurons are wired according to a more elaborate plan, called the *transformer*. Its examples are texts, cut into pieces of words.

Its output, though, looks like that of our digit network (at least from what I've read: I'm a long way from understanding how it all works). We had ten output neurons, one per digit. It has something like a hundred thousand, one for each possible piece of a word, and softmax shares 100% of confidence between them. **It picks the next piece, adds it to the text, and starts again.**

<span class="fluo">The training loop is the one you wrote</span>: the model predicts the next word, we compare with the real one, share out the error, and nudge every knob. What's expensive is the repetition. There are billions of knobs to correct, over billions of examples, and that's what the warehouses full of graphics cards are for.

<span><strong>3 knobs, then 17, then 2,410, then billions.</strong> Every time, the same loop tunes them.</span>
{: .nn-thread}

Scroll back to the top of the page, and draw a digit in the black box. You now know what goes on behind it: 64 numbers go in, 2,410 knobs multiply and add them up, and ten confidences come out.

The best way to keep going is to change the code. Give the email network eight hidden neurons. Cut the digit network down to four, and see which digits it mixes up first. Then swap my data for yours: two columns of a spreadsheet and a third one to predict are enough to get started.

If you want to go further, here are four references.

- [3Blue1Brown, *Neural networks*](https://www.3blue1brown.com/topics/neural-networks): a very visual series of videos. You'll find the knobs there already, as *knobs and dials*.
- [Michael Nielsen, *Neural Networks and Deep Learning*](http://neuralnetworksanddeeplearning.com/): a free online book that follows the same path as this page, with the math included.
- [Andrej Karpathy, *Neural Networks: Zero to Hero*](https://karpathy.ai/zero-to-hero.html): he too writes everything by hand before using PyTorch, and goes all the way to a small GPT.
- [TensorFlow Playground](https://playground.tensorflow.org/): a network to tune in your browser, for more boundary folding.
{: .nn-rows}

What's next
{: .nn-kicker}

This post is the first of a series. I'm working on the others, and I'll publish them if this one was useful to you. Here's the plan.

- **Day 2. The model file.** The 2,410 knobs vanish when you close the tab. How to save them to a file, load them back, and use them from another program.
- **Day 3. Checking a model's quality.** A score of 90% doesn't tell you which answers are wrong. What to measure, and how to know whether a model is usable.
- **Day 4. PyTorch.** This article's network rewritten with the library, then trained on larger images, with a graphics card.
- **Day 5. Hugging Face.** How to publish a model there, and how to pick up one that's already trained and adapt it to your needs.
- **Day 6. Distillation.** Training a small network to imitate a big one, to get a lighter model.
- **Day 7. From digits to text.** What changes when the network has to predict words: cutting up the text, and the transformer architecture.
{: .nn-rows}

And well done. You wrote a neuron, trained it, connected several of them and taught them to read digits, with a single correction rule and a lot of `for` loops. A year and a half ago, I didn't even know a developer could do that. <span class="fluo">You can, and you just did.</span>
