---
title: "Astroshell"
layout: miscellaneous-post
order: 35
description: "My Python library for comparing astronomical maps and spectra, tracking correlated noise and mapping gas and dust in star-forming regions."
---

I built **Astroshell** to compare observations of interstellar gas and dust from different telescopes. I want to know which structures survive a change in resolution and how precisely I can still measure a spectral line.

## Matching two observations

Suppose one map has a 15-arcsecond beam and another a 30-arcsecond beam. If I [smooth the sharper map first and then reproject it](https://learn.astropy.org/tutorials/SpectralCubeReprojectExample.html), the change of grid can blur it further. Astroshell passes synthetic point sources through both steps and calibrates the smoothing for a 30-arcsecond beam **on the final grid**.

Both steps also work separately on regular FITS maps and cubes with circular beams. The spatial routines account for missing pixels, and beam matching can rescale intensities in Jy per beam when the beam area changes.

For spectra, Astroshell accounts for the extra broadening from rebinning. An experimental method aims to preserve a line’s intensity-weighted velocity. For shifts between channel grids I can use linear or Kaiser-windowed sinc interpolation. Sampling and aliasing checks help me choose a grid.

## How reliable are the measurements?

Smoothing makes neighbouring channels share noise. Treating them as independent can make a line measurement look more precise than it is. Astroshell propagates the **covariance between spectral channels** into uncertainties on integrated intensities and fitted line parameters.

Noise estimates are available per map, image tile or spectrum. I use the median absolute deviation, sigma clipping, biweight or channel differences, with a Fourier check for white noise.

I compared Astroshell with two **GILDAS CLASS** workflows using different Gaussian kernel widths, one conventional and one calibrated by Astroshell. Of 177 synthetic cases, 78 yielded spectra from all three workflows under the original test criteria. Astroshell came closest to the requested line width in all 78 and to the reference Gaussian profile in 71.

## Mapping gas and dust

My Python implementation of [point process mapping (PPMAP)](https://doi.org/10.1093/mnras/stv2248) uses Herschel images at five wavelengths to map how much molecular hydrogen is associated with dust at different temperatures. It accounts for each band’s angular response. I check the reconstruction by adding artificial sources with known properties and measuring how well the method recovers them.

## Other applications

- **Stellar feedback and gas dynamics.** I estimate gas column densities assuming local thermodynamic equilibrium (LTE). I also calculate thermal pressure, dynamical ages and the energy and momentum supplied by stellar winds.
- **Structure and geometry.** I measure masses and sizes of structures in dendrograms, deproject coordinates in galaxy maps and study radial trends with galactocentric distance.
- **Images and spectra.** I make RGB composites, segment images, inspect Fourier power spectra and model blackbody emission. The library also includes coordinate and unit conversions, statistics and regression.

## From my research projects

Several of my research workflows still live in separate projects.

- In [M33](https://arxiv.org/html/2406.03601v2#S3.SS4), I combined column-density maps at different resolutions to recover finer structure through spatial decomposition.
- **Spectral-line modelling.** Use a two-layer, multicomponent radiative-transfer model to represent emission and absorption from multiple velocity components in foreground and background gas. I used this approach to interpret self-absorbed [C II] spectra in RCW 79. [RCW 79 paper, Appendix B](https://arxiv.org/html/2504.08976v3#A2)
- My other tools detect spectral signals and make channel maps of emission in selected velocity intervals.
- Position–velocity diagrams show how gas velocity varies along a path across the sky. I animate a moving or rotating cut to follow the gas across a region.
- I also work with surrogate models and greybody spectra.

[Astroshell on GitHub](https://github.com/eduard-keilmann/astroshell) (currently private)
