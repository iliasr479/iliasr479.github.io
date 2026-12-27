---
title: SentinelHelmet
summary: A motorcycle that will not start unless the rider wears the helmet and is sober.
order: 4
year: "2026"
color: orange
context: Paper at IEEE QPAIN 2026
team: Ilias Ahmad, Sheikh Tariful Islam
role: I built the radio link between the helmet and the bike.
image: /uploads/sentinel-helmet.webp
imageAlt: Orange motorcycle helmet with an Arduino, sensors and wiring mounted on it
numbers: []
links:
  - { label: Read the paper, url: "https://doi.org/10.1109/QPAIN69676.2026.11545890" }
  - { label: See the code, url: "https://github.com/iliasr479/Enhanced-Smart-Helmet-for-Rider-Safety-and-Accident-Alerts" }
gallery: []
---
A helmet only protects a rider who wears it. SentinelHelmet is two units that talk by radio: one in the helmet, one on the bike.

## How it works

The helmet checks that the strap is closed and that the rider's breath is clear of alcohol. Only then does it send a signal to the bike. If the signal stops, the ignition locks in about half a second. Losing the link is treated as unsafe, so a fault never leaves the bike running by mistake.

If the motion sensor detects a crash, the helmet sends a text message with its location. It does not need a smartphone.

## Test results

These come from small, controlled tests, with 10 people and 52 staged crash events.

| Measure | Result |
| --- | --- |
| Helmet worn or not | 96% correct |
| Alcohol detection | 90% correct |
| Crashes caught | 96%, with 8% false alarms |
| Emergency messages delivered | 93% |
| Battery life | about 12 hours |
