---
title: "AstroShell"
layout: miscellaneous-post
order: 35
description: "My Python library for comparing astronomical maps and spectra, tracking correlated noise and mapping gas and dust in star-forming regions."
---

<!-- old fomrulations

####

I built **Astroshell** as a Python library for several stages of astrophysical data analysis. Its routines cover everything from preparing FITS maps and spectra to examining the motions of gas and modeling how it emits and absorbs radiation.

- **Spectra and data cubes.** Smooth spectra along the spectral axis, detect signals automatically, and make channel maps or position–velocity (PV) cuts. A channel map shows where emission appears in a selected velocity interval. A PV cut shows how the velocity structure changes along a path across the sky.
- **Dust and gas maps.** Apply the spatial-decomposition method from my M33 study, which combines column-density maps at different resolutions using convolutions to recover finer structure. [M33 paper, Sect. 3.4](https://arxiv.org/html/2406.03601v2#S3.SS4)
- **Physical modeling.** Work with surrogate models, perform energy calculations, and model thermal emission with blackbody and graybody models.
- **Additional analysis tools.** Convert coordinates and physical units, compute statistics, and use dendrograms to identify structures and estimate their masses.
- In [M33](https://arxiv.org/html/2406.03601v2#S3.SS4), I combined column-density maps at different resolutions to recover finer structure through spatial decomposition.
- **Spectral-line modeling.** Use a two-layer, multicomponent radiative-transfer model to represent emission and absorption from multiple velocity components in foreground and background gas. I used this approach to interpret self-absorbed [C II] spectra in RCW 79. [RCW 79 paper, Appendix B](https://arxiv.org/html/2504.08976v3#A2)

##### -->

{% include miscellaneous-image.html src="/assets/miscellaneous/astroshell-logo.svg" max_width="24rem" alt="AstroShell logo" %}

I built **AstroShell** as a Python library for several stages of astrophysical data analysis and to study and model observations of interstellar gas and dust from different telescopes. Its routines cover everything from preparing FITS maps and spectra to examining the motions of gas and modeling how it emits and absorbs radiation. For example, I want to know which structures survive a change in resolution and how precisely I can still measure a spectral line.

## How I analyze maps and spectra

- **Spectra and data cubes.** Where does the gas emit, and how does it move? I use beam convolution to bring maps to a common spatial resolution and smooth spectra to a common spectral resolution. AstroShell calibrates both steps to account for the extra blur from regridding, reprojection, and spectral rebinning, then checks the final resolutions against the targets. I detect peaks and continuous signal intervals across a cube. Channel maps show emission in selected velocity ranges. Position–velocity (PV) cuts trace changes along a path on the sky. Animating a moving or rotating cut reveals how the velocity pattern changes across a region.
- **Expanding shells.** AstroShell automatically detects shell candidates in integrated intensity maps and velocity channels and estimates their centers, radii, systemic velocities, and expansion speeds. I developed models for optically thin shells, inclined rings, and radiative transfer through layered spherical shells (including optically thick walls and self-absorption). The layered model jointly fits excitation temperature and line-center optical depth over continuous ranges. AstroShell convolves the simulated emission with the telescope beam and spectral response, then integrates it over each velocity channel. I use position–velocity cuts and additional tracers to test whether overlapping gas clouds can explain the emission.
- **Dust and gas maps.** In [my M33 study, Sect. 3.4](https://arxiv.org/html/2406.03601v2#S3.SS4), I combined column-density maps at different resolutions to recover finer structure. This spatial decomposition uses maps of dust opacity (κ) and emissivity index (β). I also estimate gas column densities under the assumption of local thermodynamic equilibrium (LTE).
- **Spectral-line modeling.** Use a two-layer, multicomponent radiative-transfer model to represent emission and absorption from multiple velocity components in foreground and background gas. I used this approach to interpret self-absorbed [C II] spectra in RCW 79. [RCW 79 paper, Appendix B](https://arxiv.org/html/2504.08976v3#A2)
- **Physical modeling.** I use blackbody and graybody spectra to model thermal emission and work with surrogate models. To study stellar feedback, I calculate thermal pressure, dynamical ages and the energy and momentum supplied by stellar winds.
- **Additional analysis tools.** I use dendrograms to identify structures and measure their sizes and masses. I deproject galaxy maps, study radial trends, make RGB composites, segment images and inspect Fourier power spectra. Other tools cover coordinate and unit conversions, statistics and regression.

## Matching two observations

Suppose one map has a 15-arcsecond beam and another a 30-arcsecond beam. If I [smooth the sharper map first and then reproject it](https://learn.astropy.org/tutorials/SpectralCubeReprojectExample.html), the change of grid can blur it further. AstroShell passes synthetic point sources through both steps and calibrates the smoothing for a 30-arcsecond beam **on the final grid**.

Both steps also work separately on regular FITS maps and cubes with circular beams. The spatial routines account for missing pixels, and beam matching can rescale intensities in Jy per beam when the beam area changes.

For spectra, AstroShell accounts for the extra broadening from rebinning. An experimental method aims to preserve a line’s intensity-weighted velocity. For shifts between channel grids I can use linear or Kaiser-windowed sinc interpolation. Sampling and aliasing checks help me choose a grid.

## How reliable are the measurements?

Smoothing makes neighbouring channels share noise. Treating them as independent can make a line measurement look more precise than it is. AstroShell propagates the **covariance between spectral channels** into uncertainties on integrated intensities and fitted line parameters.

Noise estimates are available per map, image tile or spectrum. I use the median absolute deviation, sigma clipping, biweight or channel differences, with a Fourier check for white noise.

I compared AstroShell with two **GILDAS CLASS** workflows using different Gaussian kernel widths, one conventional and one calibrated by AstroShell. Of 177 synthetic cases, 78 yielded spectra from all three workflows under the original test criteria. AstroShell came closest to the requested line width in all 78 and to the reference Gaussian profile in 71.

## Mapping gas and dust

My Python implementation of [point process mapping (PPMAP)](https://doi.org/10.1093/mnras/stv2248) uses Herschel images at five wavelengths to map how much molecular hydrogen is associated with dust at different temperatures. It accounts for each band’s angular response. I check the reconstruction by adding artificial sources with known properties and measuring how well the method recovers them.

[AstroShell on GitHub](https://github.com/eduard-keilmann/astroshell) (currently private)

## Why AstroShell?

“Astro” stands for astrophysics. I chose “Shell” because I pictured a seashell holding my collection of analysis tools. In the logo, the curved ribs and hinge of a scallop shell also trace the outline of an expanding shell of gas around an H II region, inspired by RCW 79. The pearl inside represents the tools I’ve gathered in AstroShell and doubles as the star that ionizes the surrounding gas.
