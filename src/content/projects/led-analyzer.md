---
title: "PhotonIQ, an LED tester"
summary: "A low-cost setup that measures an LED and uses machine learning to sort it by color and quality."
order: 5
year: "2026"
color: blue
areas: [Machine learning, Embedded systems]
context: Paper conditionally accepted
role: I built and tested the photodiode and color-sensor measurements, and trained models.
image: /uploads/led-tester.webp
imageAlt: A lit blue LED facing sensors on a breadboard, wired to an Arduino
numbers: []
course: EEE 460
tools: [Arduino, Python, scikit-learn, Streamlit]
links:
  - { label: See the code, url: "https://github.com/iliasr479/OPTICAL-quality-analysis-AND-CLASSIFICATION-OF-LEDS" }
gallery:
  - { image: /uploads/led-dark-box.webp, caption: The sensors inside the dark box that keeps room light out }
  - { image: /uploads/led-bench.webp, caption: The whole tester with its lid off }
---
Two LEDs can look the same but have different quality. We could not find any ready dataset for this, so we built the measurement setup and collected the data ourselves.

In the paper, we test the models on LEDs that they have never seen before, not only on new readings of the same LEDs. This is harder, but it is a fairer test.
