---
title: "MAC unit, from RTL to layout"
summary: "We took one multiply-accumulate design to layout two times, with a commercial 45 nm flow and an open-source 130 nm flow, and compared them."
order: 1
year: "2026"
color: pink
areas: [Chips and digital design]
context: Paper presented at ICECE 2026
team: Mohammad Al Hosan Kanon, Ilias Ahmad, Sheikh Tariful Islam, Nafis Sadik, Sohan Ahmed Rifat, Md. Alamgir Islam, Archishman Sarkar
role: I wrote most of the RTL, ran the output-delay sweep, reran the 8-bit and 32-bit sweeps in both flows for the reviewers, and gave the talk.
image: /uploads/mac-cadence-layout.webp
imageAlt: Dense routed layout of the MAC unit, with wires of many colors filling a square core
imageCaption: "The final layout from the commercial flow, 45 nm, 47 × 47 µm"
numbers:
  - { label: Clock, value: 100 MHz }
  - { label: "Core density, 45 nm", value: "94.5%" }
  - { label: DRC errors, value: "0" }
course: EEE 468, VLSI Laboratory
tools: [Verilog, SystemVerilog, Cadence Genus, Cadence Innovus, Cadence Virtuoso, Yosys, OpenROAD]
videos:
  - { title: "The commercial flow, from RTL to layout", url: "https://youtu.be/y4V6kCBftXc" }
links:
  - { label: See the code, url: "https://github.com/iliasr479/RTL-to-GDSII-MAC-FIFO-Accelerator" }
  - { label: Open the dataset, url: "https://doi.org/10.17632/9h996rshsm.2" }
gallery:
  - { image: /uploads/mac-openroad-chip.webp, caption: "The 130 nm version from the open-source flow, with its pad ring" }
  - { image: /uploads/mac-openroad-core.webp, caption: "The same design from the open-source flow, 130 nm, core only" }
---
A multiply-accumulate (MAC) unit multiplies two numbers and adds the result to a running total. AI does this same step billions of times. We started this as our VLSI lab project, and later it became a paper.

## The design

Our MAC unit has a parameterized width, signed and unsigned modes, a three-stage datapath and a ready/valid handshake. At 16 bits it carries a 40-bit accumulator. A constrained-random testbench reached all 288 cross-coverage bins in 50,000 cycles.

## How small can the core be?

In the commercial flow we made the core smaller again and again until the timing failed. The smallest size that still met timing was 47 × 47 µm.

| Core side | Density | Timing |
| --- | --- | --- |
| 53 µm | 73.0% | Met |
| 51 µm | 81.6% | Met |
| 49 µm | 87.2% | Met |
| 48 µm | 89.4% | Met |
| **47 µm** | **94.5%** | **Met** |
| 46 µm | 98.4% | Failed by 0.406 ns |

## Comparing the two flows

| | Commercial, 45 nm | Open source, 130 nm |
| --- | --- | --- |
| Tools | Cadence Genus and Innovus | Yosys and OpenROAD |
| Process kit | GPDK045 | IHP SG13G2 |
| Cells after synthesis, 16-bit | 778 | 3,652 |
| RTL to layout | about 1.5 hours | about 7 minutes |

The open-source flow used 3.7 times as many cells at 8 bits, 4.7 times at 16 bits and 6.1 times at 32 bits. But the two processes are different, so this compares the whole flows, not only the tools.

These are finished layouts. We have not manufactured the chip.
