---
title: UART on an FPGA
summary: "A serial transmitter and receiver with parity checking. We wrote it in Verilog and ran it on a real board."
order: 7
year: "2025"
color: teal
areas: [Chips and digital design]
context: Course project at BUET
image: /uploads/uart-fpga.webp
imageAlt: FPGA training board running the UART design with its indicator lights on
numbers: []
course: "EEE 304, Digital Electronics Laboratory"
tools: [Verilog, Quartus, FPGA board]
team: "Ilias Ahmad, Puspita Mobarak, Md. Al-Amin, Mohammad Al Hosan Kanon, Dipto Archishman Saha"
videos:
  - { title: "Presentation and demonstration", url: "https://youtu.be/8v76aOxAooQ" }
links:
  - { label: See the project files, url: "https://github.com/iliasr479/UART-Verilog-FPGA" }
gallery: []
---
UART is a simple way for two chips to send data to each other. We wrote the transmitter and the receiver as state machines in Verilog. The state machine layout and the first testbench follow the public [Nandland UART tutorial](https://nandland.com/uart-serial-port-module/). We added a parity bit to catch errors, an error flag and status outputs, and ran the design on an FPGA board using Quartus.
