---
title: "Can you spot the stripes?"
layout: miscellaneous-post
order: 40
description: "Try spotting artifacts in a simulated gas cloud and see what happens when we try to remove them."
---

An astronomical map can contain patterns introduced by the way it was observed or processed. Stripes are a good example. They can look quite different from the cloud you are interested in, yet overlap the same pixels. How do you remove one while keeping the other?

The example below uses a simulated cloud. I added vertical offsets to a few groups of columns. All intensity panels use the same scale within each comparison.

The example uses a simple column-median rule developed independently of my Astro PCA tool. On this simulated map, the attempted correction removes part of the cloud and increases the overall error.

{% include miscellaneous-image.html src="/assets/miscellaneous/stripe-observation.png" alt="Simulated emission map with several bright and dark vertical stripes crossing an extended cloud" %}

<details class="miscellaneous-demo">
  <summary>Reveal the added stripes and the attempted correction</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/stripe-comparison.png" alt="The known injected stripe locations, the true simulated cloud, and the result of subtracting a column-by-column baseline" %}
  <p>Take the median of each column and subtract the median across those values. Flag columns where the result differs from zero by more than 0.20 intensity units. The two masks show which columns got an injected offset and which ones triggered that rule.</p>
</details>

<details class="miscellaneous-demo">
  <summary>See why the correction failed</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/stripe-residual.png" alt="Corrected map minus the true cloud, showing a residual band at the cloud’s position" %}
  <p>The correction subtracts the estimated offsets from the flagged columns. In this example it catches 8 of the 12 injected columns and flags 46 other columns. It mistakes part of the cloud for a stripe. The mean absolute error across the map rises from 0.035 to 0.148 intensity units. With real observations I don’t know the true cloud in advance, so preserving the signal is a separate check.</p>
</details>

## Astro PCA Data Reduction

I built **Astro PCA Data Reduction** to clean three-dimensional astronomical spectral cubes. It uses principal component analysis (PCA) to model and subtract unwanted baseline structure. The tool can identify channels with line emission automatically and corrects the baseline across the full spectrum, including those channels. In one workflow I can go from a raw FITS cube to a cleaned cube and an integrated-intensity map, with diagnostics to check how the correction affected the signal. Tests with simulated cubes check that the baseline gets flatter, the protected line flux stays close to the known input, and the recovered map gets very close to the reference.

[Astro PCA Data Reduction on GitHub](https://github.com/eduard-keilmann/Astro_PCA_DataReduction) (currently private)
