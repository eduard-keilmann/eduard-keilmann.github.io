---
title: "Astroshell"
layout: miscellaneous-post
order: 35
description: "A Python library for astrophysical data analysis, with tools for (automatic) spectral-line detection, data cubes, column-density mapping, and radiative-transfer modelling."
---

I built **Astroshell** as a Python library for several stages of astrophysical data analysis. Its routines cover everything from preparing FITS maps and spectra to examining the motions of gas and modelling how it emits and absorbs radiation.

- **Spectra and data cubes.** Smooth spectra along the spectral axis, detect signals automatically, and make channel maps or position–velocity (PV) cuts. A channel map shows where emission appears in a selected velocity interval. A PV cut shows how the velocity structure changes along a path across the sky.
- **Dust and gas maps.** Apply the spatial-decomposition method from my M33 study, which combines column-density maps at different resolutions using convolutions to recover finer structure. [M33 paper, Sect. 3.4](https://arxiv.org/html/2406.03601v2#S3.SS4)
- **Spectral-line modelling.** Use a two-layer, multicomponent radiative-transfer model to represent emission and absorption from multiple velocity components in foreground and background gas. I used this approach to interpret self-absorbed [C II] spectra in RCW 79. [RCW 79 paper, Appendix B](https://arxiv.org/html/2504.08976v3#A2)
- **Physical modelling.** Work with surrogate models, perform energy calculations, and model thermal emission with blackbody and greybody models.
- **Additional analysis tools.** Convert coordinates and physical units, compute statistics, and use dendrograms to identify structures and estimate their masses.

## An example of matching two observations

Suppose I have one map with a 15-arcsecond beam and another with a 30-arcsecond beam. Smoothing the sharper map to 30 arcseconds before reprojecting it can leave the final map with an even broader beam, because resampling onto a new sky grid can add blur (in common workflows that [smooth first and reproject second](https://learn.astropy.org/tutorials/SpectralCubeReprojectExample.html), the smoothing kernel is often chosen without accounting for this). When I combine both steps in Astroshell, I can have it account for that extra blur when choosing the smoothing kernel, so the final effective beam matches the 30-arcsecond target on the comparison grid. I can also run smoothing and reprojection separately.

The spatial routines account for missing pixels, and beam matching can optionally rescale intensities in Jy per beam when the beam area changes. The current routines support maps and cubes on regular FITS grids with square spatial pixels and circular beams.

The same principle applies along the spectral axis. Rebinning can broaden the spectral response, so Astroshell can account for that broadening when choosing the smoothing kernel to match the requested effective resolution on the new channel grid.

The spatial routines are the most extensively tested part of the package.

## Mapping dust with PPMAP

Astroshell includes an implementation of **PPMAP** (point process mapping) written entirely in Python. The method uses dust continuum images taken at several wavelengths to estimate how column density is distributed across the sky and among dust temperatures. It accounts for the different angular responses of the input images. My implementation also uses synthetic sources with known parameters to check how well the reconstruction recovers them. [Original paper by Marsh, Whitworth, and Lomax (2015)](https://doi.org/10.1093/mnras/stv2248)

[Astroshell on GitHub](https://github.com/eduard-keilmann/astroshell) (currently private)
