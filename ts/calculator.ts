// Get HTML elements safely
const amountInput = document.getElementById("amount") as HTMLInputElement;
const rateInput = document.getElementById("rate") as HTMLInputElement;
const yearsInput = document.getElementById("years") as HTMLInputElement;
const calculateBtn = document.getElementById("calculateBtn") as HTMLButtonElement;

const emiOutput = document.getElementById("emi") as HTMLParagraphElement;
const totalOutput = document.getElementById("total") as HTMLParagraphElement;
const interestOutput = document.getElementById("interest") as HTMLParagraphElement;

calculateBtn.addEventListener("click", (): void => {
    const amount: number = parseFloat(amountInput.value);
    const rate: number = parseFloat(rateInput.value);
    const years: number = parseFloat(yearsInput.value);

    if (isNaN(amount) || isNaN(rate) || isNaN(years) || amount <= 0 || rate <= 0 || years <= 0) {
        alert("Please enter valid positive numbers for all fields.");
        return;
    }

    const monthlyRate: number = rate / 12 / 100;
    const months: number = years * 12;

    // EMI formula
    const emi: number = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment: number = emi * months;
    const totalInterest: number = totalPayment - amount;

    emiOutput.textContent = `Monthly EMI: Rs. ${emi.toFixed(2)}`;
    totalOutput.textContent = `Total Payment: Rs. ${totalPayment.toFixed(2)}`;
    interestOutput.textContent = `Total Interest: Rs. ${totalInterest.toFixed(2)}`;
});
