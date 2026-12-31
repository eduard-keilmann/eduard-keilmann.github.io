---
title: "Can you spot the stripes?"
layout: miscellaneous-post
order: 40
description: "See how Astro PCA Data Reduction reduces striping in [C II] maps of RCW 49, then try spotting stripes in a synthetic example."
---

An astronomical map can contain patterns introduced by the way it was observed or processed. Stripes are a good example. They can look quite different from the cloud you are interested in, yet overlap the same pixels. How do you remove one while keeping the other?

## Astro PCA Data Reduction on RCW 49

{% include miscellaneous-image.html src="/assets/miscellaneous/astrospectra-pca-logo.png" max_width="24rem" alt="AstroSpectra PCA logo" %}

I built **Astro PCA Data Reduction** to model and subtract unwanted baseline structure in **3D FITS cubes** using principal component analysis (PCA). For observations supplied as **raw spectral files**, I developed a PCA workflow optimized for that input format.

The tool can identify channels with line emission automatically and correct the baseline across the full spectrum, including those channels. For a FITS cube, I can also produce an integrated-intensity map and check how the correction affected the signal.

Tests with synthetic cubes check that the baseline gets flatter, the line flux in the brightest regions stays close to the known input, and the recovered integrated-intensity map is closer to the reference.

Here I applied it to [C II] observations of the star-forming region RCW 49 from the [SOFIA FEEDBACK survey](https://doi.org/10.3847/1538-3881/ac8a44). The maps show line intensity integrated over velocity. Both panels use the same color scale. The diagonal stripes, especially in the lower half of the map, are less prominent after correction, while the bright curved ridge remains visible.

{% assign rcw49_map = "/assets/miscellaneous/rcw49-cii-moment0-comparison.png" %}
{% assign rcw49_map_link = rcw49_map | relative_url %}
{% include miscellaneous-image.html src=rcw49_map link=rcw49_map_link alt="Integrated [C II] intensity from RCW 49 before and after PCA correction. Diagonal stripes are less prominent in the corrected map, while the bright curved ridge remains visible." caption="RCW 49 in [C II]. Left, before PCA correction. Right, after PCA correction. Integrated intensity in K km/s. Select the image to enlarge it." %}

[Astro PCA Data Reduction on GitHub](https://github.com/eduard-keilmann/Astro_PCA_DataReduction) (currently private)

## Can you spot the stripes in a synthetic map?

For this example, I started with a synthetic cloud map and added vertical offsets to a few groups of columns. Knowing the starting map makes it possible to measure how much signal a correction removes. The simple column-median rule below is separate from the PCA workflow above.

{% include miscellaneous-image.html src="/assets/miscellaneous/stripe-observation.png" alt="Synthetic emission map with several bright and dark vertical stripes crossing an extended cloud" %}

<details class="miscellaneous-demo">
  <summary>Reveal the added stripes and the attempted correction</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/stripe-comparison.png" alt="The synthetic cloud before adding stripes, the map after the attempted correction, and the injected and flagged columns" %}
  <p>Take the median of each column and subtract the median across those values. Flag columns where the result differs from zero by more than 0.20 intensity units. The two masks show which columns got an injected offset and which ones triggered that rule.</p>
</details>

<details class="miscellaneous-demo">
  <summary>See why the correction failed</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/stripe-residual.png" alt="Corrected map minus the true cloud, showing a residual band at the cloud’s position" %}
  <p>The correction subtracts the estimated offsets from the flagged columns. In this example it catches 8 of the 12 injected columns and flags 46 other columns. It mistakes part of the cloud for a stripe. The mean absolute error across the map rises from 0.035 to 0.148 intensity units. With real observations I do not know the true cloud in advance, so preserving the signal is a separate check.</p>
</details>
