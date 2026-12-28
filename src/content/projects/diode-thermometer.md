---
title: A thermometer from a diode
summary: A circuit that reads temperature from an ordinary diode and two op-amps, designed and simulated in PSpice.
order: 14
year: "2023"
color: orange
areas: [Analog and power]
context: Course project at BUET
course: "EEE 208, Electronic Circuits Laboratory"
team: "Ilias Ahmad, Abdullah Al Mamun"
tools: [PSpice, MATLAB]
numbers: []
videos:
  - { title: "The project explained", url: "https://youtu.be/d01FD6pjk3Y" }
links:
  - { label: See the project files, url: "https://github.com/iliasr479/Diode-Digital-Thermometer" }
gallery: []
---
The voltage across a diode falls almost in a straight line as it warms up. The first op-amp keeps a constant current through the diode, and the second shifts and amplifies that small change into an output that rises with temperature.

A straight line fitted to ten simulated points, from −125 °C to 165 °C, is never off by more than about 2.4 °C. This is a simulation. The circuit was not built.
