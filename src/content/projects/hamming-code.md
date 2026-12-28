---
title: Hamming code in hardware
summary: "An error-correcting encoder and decoder that we built with logic chips on breadboards."
order: 10
year: "2024"
color: violet
areas: [Chips and digital design]
context: Course project at BUET
image: /uploads/hamming-correction.webp
imageAlt: The error correction panel, breadboards with red and green lights and many jumper wires
numbers: []
course: "EEE 310, Communication Systems Laboratory"
tools: [Logic chips, Breadboards]
team: "Sheikh Tariful Islam, Md. Nasimul Islam Nayem, Ilias Ahmad, Abdullah Al Mamun, Abdullah Al Zaber, Md. Kamal Al Hasan"
links:
  - { label: See the project files, url: "https://github.com/iliasr479/Hamming-Code-Error-Correction" }
gallery:
  - { image: /uploads/hamming-parity.webp, caption: The lights that show the received parity bits }
---
We built a (12,8) Hamming encoder and decoder with XOR and decoder chips. You can flip a bit with a switch, and the circuit finds the wrong bit and corrects it in real time. It can correct any single wrong bit.

It was a hardware project, so we had to make one connection after another from the beginning. When the LEDs were not working at first, we were all scared. But in the end it worked.
