---
title: PhotonIQ, an LED tester
summary: A low-cost bench that measures an LED and uses machine learning to sort it by color and quality.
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
Two LEDs can look the same and still differ in quality. We found no ready dataset for this problem, so we built the instrument and measured the LEDs ourselves.

The paper tests the models on LEDs they have never seen, not just on new readings of the same ones. That is the harder and fairer test.
