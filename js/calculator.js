"use strict";
// Get HTML elements safely
const amountInput = document.getElementById("amount");
const rateInput = document.getElementById("rate");
const yearsInput = document.getElementById("years");
const calculateBtn = document.getElementById("calculateBtn");
const emiOutput = document.getElementById("emi");
const totalOutput = document.getElementById("total");
const interestOutput = document.getElementById("interest");
calculateBtn.addEventListener("click", () => {
    const amount = parseFloat(amountInput.value);
    const rate = parseFloat(rateInput.value);
    const years = parseFloat(yearsInput.value);
    if (isNaN(amount) || isNaN(rate) || isNaN(years) || amount <= 0 || rate <= 0 || years <= 0) {
        alert("Please enter valid positive numbers for all fields.");
        return;
    }
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    // EMI formula
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;
    emiOutput.textContent = `Monthly EMI: Rs. ${emi.toFixed(2)}`;
    totalOutput.textContent = `Total Payment: Rs. ${totalPayment.toFixed(2)}`;
    interestOutput.textContent = `Total Interest: Rs. ${totalInterest.toFixed(2)}`;
});
