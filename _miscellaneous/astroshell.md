---
title: "Astroshell"
layout: miscellaneous-post
order: 45
description: "A Python library for astrophysical data analysis, including FITS processing, spectral smoothing, structure identification, and dust-emission modelling."
---

I built **Astroshell** as a Python library for several stages of astrophysical data analysis. Among other things, it can process FITS maps and spectral cubes, smooth spectra along the spectral axis, convert coordinates and physical units, compute statistics, identify structures with dendrograms, and model emission.

The tools address different questions. Dendrogram routines help identify structures in an emission map and estimate their masses. Blackbody and greybody models describe how thermal emission changes with frequency or wavelength. Spatial routines help put observations from different telescopes on a common footing.

## An example of matching two observations

Suppose I have one map with a 15-arcsecond beam and another with a 30-arcsecond beam. Astroshell can smooth the sharper map to 30 arcseconds and reproject it onto the sky grid I want to use for the comparison. Convolution sets the angular resolution, and reprojection sets where the pixels sample the sky. I can run those steps separately or together.

The spatial routines account for missing pixels, and beam matching can optionally rescale intensities in Jy per beam when the beam area changes. The current routines support maps and cubes on regular FITS grids with square spatial pixels and circular beams.

The spatial routines are the most extensively tested part of the package.

## Mapping dust with PPMAP

Astroshell includes an implementation of **PPMAP** (point process mapping). The method uses dust continuum images taken at several wavelengths to estimate how column density is distributed across the sky and among dust temperatures. It accounts for the different angular responses of the input images. [Original paper by Marsh, Whitworth, and Lomax (2015)](https://doi.org/10.1093/mnras/stv2248)

[Astroshell on GitHub](https://github.com/eduard-keilmann/astroshell) (currently private)
