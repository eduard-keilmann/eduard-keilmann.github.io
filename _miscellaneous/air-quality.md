---
title: "What is in the air around us?"
layout: miscellaneous-post
order: 20
description: "A dashboard for exploring local air quality, nearby sensors, and how the readings change over time."
---

During my physics studies in Mainz, I took meteorology as a minor (as well as computer science / informatics and also, in addition to the mathematics that was part of my physics degree, I also studied mathematics as a separate minor). 
And I still like looking at how atmospheric conditions change from place to place. I built AirQualityWeb to look up a location, see the sensors nearby, and explore recent air-quality readings.

The dashboard adapts to smartphones and desktops. You can use the browser’s location feature on a phone or desktop to find nearby sensors and explore how readings have changed over time.

I built AirQualityWeb as a full-stack project, with a React dashboard and a Python backend using FastAPI. The backend uses a ports-and-adapters architecture. The core air-quality calculations depend on shared interfaces, and each data provider has its own adapter. I added caching and request limits to manage provider quotas, and automated tests cover how the app retries temporarily unavailable requests and enforces those limits.

[AirQualityWeb on GitHub](https://github.com/eduard-keilmann/AirQualityWeb) (currently private)

{% include miscellaneous-image.html src="/assets/miscellaneous/airqualityweb-pasadena-2026-12-17.png" alt="AirQualityWeb dashboard showing air-quality readings for Pasadena, California, including NO₂ and NO" caption="Pasadena, California, captured on 17 December 2026. Data from OpenAQ." placeholder="Dashboard screenshot for Pasadena, California" %}

{% include miscellaneous-image.html src="/assets/miscellaneous/airqualityweb-mainz.webp" alt="AirQualityWeb dashboard displaying illustrative air-quality readings for Mainz, Germany" caption="Mainz, Germany, shown with illustrative data." placeholder="Dashboard example for Mainz, Germany" %}

## Forecasting particulate matter

AirQualityWeb will soon offer particulate-matter forecasts using a machine learning model I developed and trained. I will use backtests on historical measurements to check how well the model predicts later readings using the information that would have been available at the time.

## Where does the reading come from?

A map gives the number some context. I can see where a sensor is, how far it is from the selected location, and which readings are available. The particulate-matter history shows when a concentration changed and where there are gaps in the record.

The dashboard combines air-quality readings from providers including Sensor.Community, OpenAQ, and Germany’s Environment Agency (UBA), with weather data from Open-Meteo.

The backend normalizes pollutant concentrations to micrograms per cubic metre (µg/m³). For the air-quality index (AQI), it then converts each concentration to the unit required by the pollutant’s thresholds under the selected standard. For example, the US EPA uses parts per billion (ppb) for nitrogen dioxide and parts per million (ppm) for ozone. The highest available pollutant sub-index determines the overall AQI.
