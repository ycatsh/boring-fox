"use strict";

const rates = {};
const [amount, currencyFrom, currencyTo, amountOut, rate] =
  ["#amount", "#currency-from", "#currency-to", "#amount-out", "#rate"].map($);

for (const select of [currencyFrom, currencyTo]) {
  select.append(...CONFIG.currencies.map((code) => new Option(code)));
}
currencyTo.selectedIndex = 1;

async function convertCurrency() {
  const value = parseFloat(amount.value);
  const [from, to] = [currencyFrom.value, currencyTo.value];
  if (isNaN(value)) return (amountOut.value = "");

  try {
    rates[from] ??= fetch(`https://api.frankfurter.dev/v1/latest?base=${from}`)
      .then((response) => response.json())
      .then((data) => ({ ...data.rates, [from]: 1 }));
    const factor = (await rates[from])[to];
    if (!factor) throw new Error(`No rate for ${from} to ${to}`);
    amountOut.value = (value * factor).toFixed(2);
    rate.textContent = `1 ${from} = ${factor} ${to}`;
  } catch {
    delete rates[from];
    amountOut.value = "";
    rate.textContent = `Couldn't get the ${from} to ${to} rate.`;
  }
}

amount.oninput = currencyFrom.onchange = currencyTo.onchange = convertCurrency;

const [unitIn, unitFrom, unitTo, unitOut] = ["#unit-in", "#unit-from", "#unit-to", "#unit-out"].map($);
unitTo.innerHTML = unitFrom.innerHTML;
unitTo.value = "0.3048"; // feet

function convertUnits() {
  const value = parseFloat(unitIn.value);
  unitOut.value = isNaN(value) ? "" : +((value * unitFrom.value) / unitTo.value).toFixed(4);
}

unitIn.oninput = unitFrom.onchange = unitTo.onchange = convertUnits;
