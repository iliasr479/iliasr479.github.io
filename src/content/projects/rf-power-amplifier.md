---
title: "433 MHz RF amplifier"
summary: "A Class-A RF amplifier that we designed and simulated at transistor level in a 90 nm process kit."
order: 3
year: "2026"
color: yellow
areas: [Analog and power]
context: Paper at IEEE ICECTE 2026
team: Mohammad Al Hosan Kanon, Shohan Ahmed Rifat, Ilias Ahmad, Md. Alamgir Islam
image: /uploads/rf-schematic.webp
imageAlt: Transistor-level schematic of the 433 MHz amplifier with its matching networks
numbers:
  - { label: Gain, value: 23.4 dB }
  - { label: Peak efficiency (PAE), value: "42.3%" }
  - { label: Saturated output, value: 17 dBm }
course: "EEE 466, Analog Integrated Circuits and Design Laboratory"
tools: [Cadence Virtuoso, QUCS Studio]
videos:
  - { title: "Course presentation of the first version, before the redesign for the paper", url: "https://youtu.be/OEaMlSve1Es" }
links:
  - { label: Read the paper, url: "https://doi.org/10.1109/ICECTE69292.2026.11429413" }
  - { label: See the design files, url: "https://github.com/iliasr479/Class-A-RF-Power-Amplifier-433MHz" }
gallery:
  - { image: /uploads/rf-gain.webp, caption: "Simulated gain against frequency, peaking at 433 MHz" }
---
Many small wireless devices, like remote controls and sensors, use 433 MHz. The power amplifier is the last stage before the antenna. So the range of the signal and the battery life depend a lot on it.

## The circuit

It has a single common-emitter stage with an NPN transistor from Cadence's 90 nm generic kit, and matching networks at the input and the output. We designed and simulated the published version in Cadence Virtuoso.

## Simulated results at 433 MHz

| Measure | Result |
| --- | --- |
| Power gain | 23.42 dB |
| Output power at 1 dB compression | 13.9 dBm |
| Saturated output power | 17.03 dBm |
| Peak power-added efficiency | 42.3% |
| Input third-order intercept | −1.16 dBm |
| Input and output reflection | −13.38 dB and −13.43 dB |
| Bias current | 24.59 mA |

The amplifier stays unconditionally stable from 1 MHz to 1 GHz.
