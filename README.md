# OpenVetCalc

A small, bilingual toolkit for veterinarians and veterinary students. This first prototype estimates resting energy requirement (RER) in dogs and cats.

## Try it

Download the files together and open `index.html` in a browser. Enter a body weight in kilograms. The calculation runs locally without sending patient information to a server.

For example, 4 kg gives **198.0 kcal/day** after rounding to one decimal place.

## Method and limits

RER (kcal/day) = 70 × (body weight in kg)^0.75

Source: [2021 AAHA Nutrition and Weight Management Guidelines for Dogs and Cats](https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/new-2021-aaha-nutrition-and-weight-management-guidelines-with-ref.pdf).

This educational prototype has not undergone clinical validation. RER alone does not determine a feeding plan. A veterinarian should select the appropriate weight and assess the patient's condition and energy needs.

## Contribute

Run `node test.js` to check the formula and input validation. To report a discrepancy, [open an issue](https://github.com/palm4430/OpenVetCalc/issues) with a synthetic example, expected value, observed value and reference. Omit patient and client identifiers.

## License

MIT. See LICENSE.
