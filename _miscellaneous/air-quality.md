---
title: "What’s in the air around us?"
layout: miscellaneous-post
order: 20
description: "A dashboard for exploring local air quality, nearby sensors, and how the readings change over time."
---

During my physics studies in Mainz, I took meteorology as a minor (as well as computer science / informatics and also, in addition to the mathematics that was part of my physics degree, I also studied mathematics as a separate minor). 
And I still like looking at how atmospheric conditions change from place to place. I built AirQualityWeb to look up a location, see the sensors nearby, and explore recent air-quality readings.

I built AirQualityWeb as a full-stack project, with a React dashboard and a Python backend using FastAPI. The backend keeps the air-quality calculations separate from the integrations that fetch data. I added caching and request limits to manage provider quotas, and automated tests cover how the app retries temporarily unavailable requests and enforces those limits.

[AirQualityWeb on GitHub](https://github.com/eduard-keilmann/AirQualityWeb) (currently private)

{% include miscellaneous-image.html src="/assets/miscellaneous/airqualityweb-pasadena-2026-12-17.png" alt="AirQualityWeb dashboard showing air-quality readings for Pasadena, California, including NO₂ and NO" caption="Pasadena, California, captured on 17 December 2026. Data from OpenAQ." placeholder="Dashboard screenshot for Pasadena, California" %}

{% include miscellaneous-image.html src="/assets/miscellaneous/airqualityweb-mainz.webp" alt="AirQualityWeb dashboard displaying illustrative air-quality readings for Mainz, Germany" caption="Mainz, Germany, shown with illustrative data." placeholder="Dashboard example for Mainz, Germany" %}

## Where does the reading come from?

A map gives the number some context. I can see where a sensor is, how far it is from the selected location, and which readings are available. The particulate-matter history shows when a concentration changed and where there are gaps in the record.

The dashboard draws on Sensor.Community for particulate-matter readings and uses Open-Meteo for weather context. A concentration in micrograms per cubic metre describes the amount of a pollutant in the air. An air-quality index converts that concentration to a scale whose categories depend on the standard used.
