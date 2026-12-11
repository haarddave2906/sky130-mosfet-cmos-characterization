# SKY130 MOSFET & CMOS Characterization Lab

An interactive semiconductor device analysis project combining LTspice-based NMOS characterization, SKY130 BSIM4 simulations, and analytical modeling to investigate MOSFET physics and CMOS inverter behavior.

**Author:** Haard Dave  
**Live demonstration:** [Explore the Device Lab](https://ephemeral-frangipane-ae4e89.netlify.app/)

## Project Objective

Explore how terminal voltages, channel geometry, and device electrostatics influence MOSFET characteristics and CMOS circuit operation.

The project connects semiconductor theory with simulated curves and interactive controls, supporting the interpretation of device behavior across different operating conditions.

## Technical Coverage

### MOSFET DC Characterization

- Drain-current transfer characteristics: ID–VGS.
- Drain-current output characteristics: ID–VDS.
- Cutoff, linear/triode, and saturation regions.
- NMOS and PMOS bias behavior.
- Analytical comparison of enhancement- and depletion-mode operation.

### Channel-Length Effects

- Comparison of current characteristics across different channel lengths.
- Channel-length modulation and saturation-region output slope.
- Small-signal output conductance and output resistance.
- Local Early-voltage estimation using a saturation-region tangent.
- Drain-induced barrier lowering (DIBL), estimated from threshold shifts between two drain biases.

### MOS-Capacitor Electrostatics

- Accumulation, depletion, weak inversion, and strong inversion.
- Surface potential and depletion-width behavior.
- Analytical quasi-static and approximate high-frequency capacitance–voltage characteristics.

### CMOS Inverter Analysis

- DC voltage-transfer characteristics.
- Input/output voltage relationship and switching threshold.
- Influence of NMOS/PMOS sizing on inverter behavior.
- Static supply-current characteristics.

### Device-Limit Demonstrations

- Conceptual drain-junction avalanche breakdown.
- Conceptual punch-through through source/drain depletion-region interaction.
- Distinction between normal channel pinch-off and breakdown mechanisms.

## Tools and Methods

| Tool or technology | Application |
| --- | --- |
| LTspice | NMOS DC transfer and output-characteristic analysis |
| ngspice | SKY130 BSIM4 MOSFET and CMOS inverter DC simulations |
| SKY130 PDK | Process-specific `nfet_01v8` and `pfet_01v8` device models |
| Analytical models | MOS electrostatics and selected device-physics demonstrations |
| HTML, CSS, and JavaScript | Interactive controls, plots, and browser-based visualization |

The supplied SKY130 characterization data uses the typical process corner at 27°C, with device bodies tied to their sources.

## Interactive Features

- Adjustable gate and drain bias.
- NMOS/PMOS selection and channel-length comparisons.
- Operating-region indicators.
- Comparative current–voltage plots.
- MOS-capacitor and CMOS inverter demonstrations.
- Exportable curves and simulation data.

## Model Scope and Interpretation

The project distinguishes process-model simulation data from analytical teaching models:

- SKY130 BSIM4 data represents simulated characteristics of the selected devices and conditions.
- Depletion-mode examples use analytical models; the standard SKY130 1.8 V devices characterized here are enhancement-mode devices.
- MOS-capacitor demonstrations use idealized electrostatic models.
- Breakdown and punch-through demonstrations are conceptual illustrations, rather than calibrated predictions of SKY130 device failure limits.
- Early voltage is a local tangent-based estimate and can vary with the operating point.

## Run the Website Locally

1. Download this repository using **Code → Download ZIP**, then extract it.
2. With Python 3 installed, open a terminal in the folder containing `index.html`.
3. Run: `python -m http.server 8000`
4. Open [http://localhost:8000](http://localhost:8000) in your browser.

The repository also includes `simulation-kit.zip` with the supplied SKY130 simulation materials.

## Engineering Focus

Semiconductor device physics · MOSFET characterization · SPICE simulation · MOS electrostatics · Short-channel effects · CMOS DC analysis · Simulation-data interpretation
