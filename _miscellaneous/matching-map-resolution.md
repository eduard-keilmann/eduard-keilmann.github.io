---
title: "Why blur a sharper image?"
layout: miscellaneous-post
order: 50
published: false
description: "A short visual example of why astronomical maps need a common resolution when comparing them pixel by pixel."
---

Two telescopes can look at the same patch of sky and record different amounts of detail. A small bright feature can look taller and narrower in the sharper map. If I compare the maps pixel by pixel at that point, some of the difference comes from the telescopes’ resolution.

The maps here come from the same simulated sky. I used two different Gaussian beams to show what resolution alone can do.

{% include miscellaneous-image.html src="/assets/miscellaneous/beam-before.png" alt="The same simulated sky seen with a narrow and a wide Gaussian beam, with different peak intensities" %}

<details class="miscellaneous-demo">
  <summary>Compare the maps at the same resolution</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/beam-after.png" alt="The sharper map smoothed to the wider beam alongside the wide-beam map, using the same intensity scale" %}
  <p>After smoothing the sharper image to the broader beam, the two views agree to within the numerical approximation used here. Both maps now represent the same angular scale.</p>
</details>

In my [M33 project]({{ '/M33-Cloud-Matching-I.-High-Resolution-H2-Maps/' | relative_url }}), comparing maps made with different instruments was part of studying how different tracers describe molecular gas across a galaxy.
