---
title: "Digital thermometer with a diode"
summary: "A circuit that reads temperature with a normal diode and two op-amps. We designed and simulated it in PSpice."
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
When a diode gets warm, its voltage falls almost in a straight line. We used this to measure temperature. The first op-amp keeps a constant current through the diode. The second one shifts and amplifies the small change, so the output goes up with temperature.

We fitted a straight line to ten simulated points, from −125 °C to 165 °C, and the error was never more than about 2.4 °C. This is only a simulation. We did not build the circuit.
