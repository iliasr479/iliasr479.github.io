---
title: Schrödinger equation solver
summary: "A MATLAB program that finds the energy levels and wavefunctions of an electron in a quantum well."
order: 15
year: "2023"
color: blue
areas: [Materials and devices]
context: Course project at BUET
course: "EEE 212, Numerical Technique Laboratory"
team: "Ilias Ahmad, Nahian Tasnim"
tools: [MATLAB]
image: /uploads/quantum-well.webp
imageAlt: Plot of a potential well with the wavefunctions drawn at their energy levels
imageCaption: Energy levels in a well 5 nm wide and 0.3 eV deep
numbers: []
links:
  - { label: See the code, url: "https://github.com/iliasr479/Schrodinger-Equation-Solver" }
gallery: []
---
We solved the time-independent Schrödinger equation with a numerical method. The program writes the equation on a grid of points, and it becomes a matrix. The eigenvalues are the allowed energies and the eigenvectors are the wavefunctions. It works for both finite and infinite wells.
