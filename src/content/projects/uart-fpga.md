---
title: UART on an FPGA
summary: A serial transmitter and receiver with parity checking, written in Verilog and run on a real board.
order: 7
year: "2024"
color: teal
context: Course project at BUET
image: /uploads/uart-fpga.webp
imageAlt: FPGA training board running the UART design with its indicator lights on
numbers: []
links:
  - { label: See the project files, url: "https://github.com/iliasr479/UART-Verilog-FPGA" }
gallery: []
---
UART is one of the simplest ways for two chips to talk. We wrote the transmitter and receiver as state machines in Verilog, added a parity bit to catch errors, and ran the design on an FPGA board using Quartus.
