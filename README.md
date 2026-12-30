# OpenVetCalc

[Open the dashboard](https://palm4430.github.io/OpenVetCalc/) or open index.html offline. The bilingual calculator runs locally without external dependencies. Use EN or ไทย to switch language and the moon button to toggle dark mode.

## Educational prototype for dogs and cats

- Resting energy requirement (kcal/day) = 70 × weight (kg)^0.75. This estimate alone cannot determine a feeding plan. [AAHA guidelines](https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/new-2021-aaha-nutrition-and-weight-management-guidelines-with-ref.pdf)
- Constant rate infusion (mL/hr) = prescribed dose (mg/kg/hr) × weight (kg) ÷ final concentration (mg/mL). Multiply µg/kg/min by 60/1000 to obtain mg/kg/hr. [CVMA reference](https://www.canadianveterinarians.net/media/he2lvokj/constant-rate-infusions-2023.pdf)

Clinical validation is pending. Independently check all calculations. CRI results display up to six significant figures. The calculator does not verify drug doses, compatibility, fluid limits or pump settings. Use the final concentration after mixing. Reset all fields between patients.

## Development

Run node test.js to check the embedded functions. Submit issues using synthetic data only. Include units and a reproducible example. MIT license.
