document.addEventListener("DOMContentLoaded", function() {
    const investmentInput = document.getElementById("investment");
    const rateOfInterestInput = document.getElementById("rate-of-interest");
    const timeInput = document.getElementById("time");
    updateInvestmentValue(investmentInput.value);
    updateRateOfInterestValue(rateOfInterestInput.value);
    updateTimeValue(timeInput.value);
    investmentInput.addEventListener("input", function() {
        updateInvestmentValue(this.value);
    });
    rateOfInterestInput.addEventListener("input", function() {
        updateRateOfInterestValue(this.value);
    });
    timeInput.addEventListener("input", function() {
        updateTimeValue(this.value);
    });
});
function updateInvestmentValue(value) {
    document.getElementById("investment-value").innerText = parseFloat(value).toLocaleString('en-IN');
}
function updateRateOfInterestValue(value) {
    document.getElementById("rate-of-interest-value").innerText = `${parseFloat(value).toFixed(1)}%`;
}
function updateTimeValue(value) {
    // Appends "year" or "years" grammatically
    document.getElementById("time-value").innerText = `${value} ${value == 1 ? 'year' : 'years'}`;
}
function calculate() {
    const p = parseFloat(document.getElementById("investment").value);
    const r = parseFloat(document.getElementById("rate-of-interest").value);
    const t = parseFloat(document.getElementById("time").value);
    const n = 4; 
    const amount = p * Math.pow((1 + (r / 100) / n), n * t);
    const i = amount - p;
    document.getElementById("invested-amount").innerText = p.toLocaleString('en-IN');
    document.getElementById("estimated-return").innerText = Math.round(i).toLocaleString('en-IN');
    document.getElementById("total-amount").innerText = Math.round(amount).toLocaleString('en-IN');
}