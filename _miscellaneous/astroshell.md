---
title: "Astroshell"
layout: miscellaneous-post
order: 45
description: "A Python toolkit for aligning astronomical FITS maps and spectral cubes so they can be compared on the same sky grid and at the same angular resolution."
---

When I compare maps from different telescopes, I often need to put them on the same sky grid and bring them to the same angular resolution. I built **Astroshell** to make those steps easier to repeat for FITS images and spectral cubes.

## Matching two observations

Suppose I have one map with a 15-arcsecond beam and another with a 30-arcsecond beam. Astroshell can smooth the sharper map to 30 arcseconds and reproject it onto the sky grid I want to use for the comparison. Convolution sets the angular resolution, and reprojection sets where the pixels sample the sky. I can run those steps separately or together.

The spatial routines account for missing pixels, and beam matching can optionally rescale intensities in Jy per beam when the beam area changes. The current routines support maps and cubes on regular FITS grids with square spatial pixels and circular beams.

Astroshell also includes utilities for coordinate and unit conversions, statistics, dendrogram analysis, and simple physical models. The spatial routines are the most extensively tested part of the package.

[Astroshell on GitHub](https://github.com/eduard-keilmann/astroshell) (currently private)
