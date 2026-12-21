---
title: "Astro PCA Data Reduction on M17"
layout: miscellaneous-post
permalink: /miscellaneous/m17-pca-diagnostics/
description: "Before-and-after maps, spectra, and baseline diagnostics for PCA correction of [C II] observations of M17."
---

I ran **Astro PCA Data Reduction** on a [C II] spectral cube of M17 from the [SOFIA FEEDBACK survey](https://irsa.ipac.caltech.edu/data/SOFIA/docs/data/selected-highlights-data-archive/star-formation/new-c-ii-maps-massive-star-formation-regions/index.html). Here I compare the cube that went into the PCA step with the corrected cube. The maps show where the correction made a difference, and the spectra show what changed along the velocity axis.

## Integrated [C II] emission

The two maps integrate the same velocity windows and use the same color scale. The bright ridges look similar after correction. The difference map makes smaller changes visible, including narrow stripes that are easy to miss in the integrated maps.

{% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/moment0_maps.webp" alt="Integrated [C II] maps of M17 before and after PCA correction with the same intensity scale" caption="Integrated intensity in K km/s. The input map is on the left and the corrected map is on the right." %}

{% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/moment0_difference.webp" alt="Difference map showing narrow stripes and positive and negative intensity changes across M17" caption="Corrected minus input integrated intensity. Red indicates an increase and blue a decrease." %}

## Baseline and spectra

The mean baseline-channel RMS across the mapped pixels drops from **1.121 K to 0.954 K**, about 15% for this run. Several narrow high-RMS stripes are less prominent after correction, although some structure remains. The average spectrum changes little around the main line peak. The individual spectra show how the correction varies across the map.

{% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/rms_maps.webp" alt="Baseline RMS maps showing less prominent high-RMS stripes after PCA correction" caption="Baseline-channel RMS before and after PCA correction, on a shared scale in K." %}

{% assign representative_spectra = "/assets/miscellaneous/m17-pca-diagnostics/representative_spectra.webp" %}
{% assign representative_spectra_link = representative_spectra | relative_url %}
{% include miscellaneous-image.html src=representative_spectra link=representative_spectra_link alt="Twelve pairs of input and PCA-corrected spectra from positions across M17" caption="Spectra at twelve positions in the map. The shaded regions show the signal windows and mask." %}

<details class="miscellaneous-demo">
  <summary>Average spectrum, channel statistics, and local examples</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/average_spectra.webp" alt="Spatially averaged spectra of M17 before and after PCA correction with nearly overlapping line peaks" caption="The spatially averaged [C II] spectrum before and after correction." %}
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/channel_statistics.webp" alt="Spatial mean and RMS at each velocity channel before and after correction" caption="Spatial mean intensity and spatial RMS as functions of velocity." %}
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/characteristic_spectra.webp" alt="Before-and-after spectra for centre, edge, bright-source, and noisy pixels" caption="Four examples show the correction at the centre, at an edge, at a bright source, and at a noisy pixel." %}
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/rms_histogram.webp" alt="Histogram of per-pixel baseline RMS before and after PCA correction" caption="Distribution of baseline-channel RMS across the map before and after correction." %}
</details>

<details class="miscellaneous-demo">
  <summary>Signal mask, PCA training pixels, and components</summary>
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/mask_overview.webp" alt="Mean spectrum with the user signal windows, final signal mask, and baseline mask marked" caption="The masks show which channels are treated as line emission and which are used to estimate the baseline." %}
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/pca_coverage_map.webp" alt="Map of spatial pixels included in or excluded from PCA training" caption="The PCA training mask includes 84.4% of the pixels on the plotted grid." %}
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/component_spectra.webp" alt="PCA basis spectra and their typical amplitudes in the fitted model" caption="PCA basis spectra and their typical contributions to the baseline model." %}
  {% include miscellaneous-image.html src="/assets/miscellaneous/m17-pca-diagnostics/explained_variance.webp" alt="Explained variance of the eight PCA components, shown individually and cumulatively" caption="The fraction of variance explained by each PCA component and by the components together." %}
</details>

[Back to the Astro PCA Data Reduction post]({{ '/miscellaneous/stripes-in-maps/' | relative_url }})
