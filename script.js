function formatPeso(value) {
  return "₱ " + value.toLocaleString();
}

function runPayroll() {
  const name = document.getElementById("empNameInput").value;
  const rate = Number(document.getElementById("rateInput").value);
  const hours = Number(document.getElementById("hoursInput").value);

  const gross = rate * hours;
  const annualPay = gross * 12;

  let tax = 0;
  let sss = 0;
  let philHealth = 0;
  let pagIbig = 0;

  const statusLabel = document.getElementById("statusLabel");

  if (annualPay < 250000) {
    statusLabel.textContent = "EXEMPT";
    statusLabel.className = "status-pill exempt-status";

    document.getElementById("taxPay").textContent = "N/A";
    document.getElementById("sssPay").textContent = "N/A";
    document.getElementById("philHealthPay").textContent = "N/A";
    document.getElementById("pagIbigPay").textContent = "N/A";
  } else {
    tax = gross * 0.2;
    sss = 750;
    philHealth = 500;
    pagIbig = 800;

    statusLabel.textContent = "WITH DEDUCTIONS";
    statusLabel.className = "status-pill taxed-status";

    document.getElementById("taxPay").textContent = formatPeso(tax);
    document.getElementById("sssPay").textContent = formatPeso(sss);
    document.getElementById("philHealthPay").textContent =
      formatPeso(philHealth);
    document.getElementById("pagIbigPay").textContent = formatPeso(pagIbig);
  }

  const netPay = gross - tax - sss - philHealth - pagIbig;

  document.getElementById("displayName").textContent = name;
  document.getElementById("grossPay").textContent = formatPeso(gross);
  document.getElementById("netPay").textContent = formatPeso(netPay);

  document.getElementById("slipCard").style.display = "block";
}
