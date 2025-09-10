// Net Salary Calculator (Kenya 2025)

// PAYE Calculation
function calculatePAYE(grossPay) {
  const bands = [
    { amount: 24000, rate: 0.1 },
    { amount: 8333, rate: 0.25 },
    { amount: 467667, rate: 0.3 },
    { amount: 300000, rate: 0.325 },
    { amount: Infinity, rate: 0.35 },
  ];

  let remaining = grossPay;
  let tax = 0;

  for (let band of bands) {
    const taxable = Math.min(remaining, band.amount);
    tax += taxable * band.rate;
    remaining -= taxable;

    if (remaining <= 0) break;
  }

  const personalRelief = 2400;
  return Math.max(tax - personalRelief, 0);
}

// SHIF Calculation (replaces NHIF)
function calculateSHIF(grossPay) {
  const shif = grossPay * 0.0275;
  return Math.max(shif, 300);
}

// NSSF Calculation
function calculateNSSF(grossPay) {
  const tier1Limit = 8000;
  const tier2Limit = 72000;

  const tier1 = Math.min(grossPay, tier1Limit);
  const tier2 = Math.max(
    0,
    Math.min(grossPay - tier1Limit, tier2Limit - tier1Limit)
  );

  return tier1 * 0.06 + tier2 * 0.06;
}

// Main function
function calculateNetSalary(basicSalary, benefits) {
  const gross = basicSalary + benefits;

  const paye = calculatePAYE(gross);
  const shif = calculateSHIF(gross);
  const nssf = calculateNSSF(gross);

  const net = gross - (paye + shif + nssf);

  return {
    "Gross Salary": gross.toFixed(2),
    PAYE: paye.toFixed(2),
    SHIF: shif.toFixed(2),
    NSSF: nssf.toFixed(2),
    "Net Salary": net.toFixed(2),
  };
}
