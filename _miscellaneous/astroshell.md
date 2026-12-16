---
title: "Astroshell"
layout: miscellaneous-post
order: 45
description: "A Python library for astrophysical data analysis, from processing FITS maps and spectral cubes to identifying structures and modelling emission."
---

I built **Astroshell** as a Python library for several stages of astrophysical data analysis. It includes tools for working with FITS maps and spectral cubes, converting coordinates and physical units, computing statistics, identifying structures with dendrograms, and modelling emission.

The tools address different questions. Dendrogram routines help identify structures in an emission map and estimate their masses. Blackbody and greybody models describe how thermal emission changes with frequency or wavelength. Spatial routines help put observations from different telescopes on a common footing.

## An example of matching two observations

Suppose I have one map with a 15-arcsecond beam and another with a 30-arcsecond beam. Astroshell can smooth the sharper map to 30 arcseconds and reproject it onto the sky grid I want to use for the comparison. Convolution sets the angular resolution, and reprojection sets where the pixels sample the sky. I can run those steps separately or together.

The spatial routines account for missing pixels, and beam matching can optionally rescale intensities in Jy per beam when the beam area changes. The current routines support maps and cubes on regular FITS grids with square spatial pixels and circular beams.

The spatial routines are the most extensively tested part of the package.

[Astroshell on GitHub](https://github.com/eduard-keilmann/astroshell) (currently private)
