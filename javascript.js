// -----------------------------
// DOM Elements
// -----------------------------
const startBtn = document.getElementById("startBtn");
const stopBtn = document.querySelector(".btn-stop");
const intervalInput = document.getElementById("intervalInput");

const voltageCard = document.getElementById("voltageCard");
const currentCard = document.getElementById("currentCard");
const resistanceCard = document.getElementById("resistanceCard");

const voltageValue = document.getElementById("voltageValue");
const currentValue = document.getElementById("currentValue");
const resistanceValue = document.getElementById("resistanceValue");

const checkboxes = document.querySelectorAll(".params input[type='checkbox']");

let running = false;
let intervalId;
let selectedParams = [];
let data = [];

// -----------------------------
// Initial empty display
// -----------------------------
function resetDisplay() {
    voltageValue.textContent = "-";
    currentValue.textContent = "-";
    resistanceValue.textContent = "-";
}

// Update dashboard for a given row
function renderParameters(row) {
    if (!row) return;
    if (selectedParams.includes("Voltage")) voltageValue.textContent = row.Voltage + " V";
    if (selectedParams.includes("Current")) currentValue.textContent = row.Current + " A";
    if (selectedParams.includes("Resistance")) resistanceValue.textContent = row.Resistance + " Ω";
}

// -----------------------------
// Start Measurement
// -----------------------------
function startMeasurement(intervalMs, startIndex = 0) {

    const R_base = 10;
    const I_base = 0.1;
    const dataPoints = 100;
    let i = startIndex;

    running = true;
    sessionStorage.setItem("running", "true");
    intervalId = setInterval(() => {
        if (i >= dataPoints) {
            stopMeasurement(true);
            return;
        }

        let R = R_base + Math.random() * 2 - 1;
        let I = I_base + i * 0.05 + Math.random() * 0.2 - 0.1;
        let V = I * R;

        let row = { "Time (ms)": i * intervalMs };
        if (selectedParams.includes("Voltage")) row.Voltage = V.toFixed(2);
        if (selectedParams.includes("Current")) row.Current = I.toFixed(3);
        if (selectedParams.includes("Resistance")) row.Resistance = R.toFixed(2);

        data.push(row);
        localStorage.setItem("measurementData", JSON.stringify(data));

        renderParameters(row);
        i++;
    }, intervalMs);
}

startBtn.addEventListener("click", () => {
    if (running) return;

    selectedParams = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    if (selectedParams.length === 0) {
        alert("Please select at least one parameter.");
        return;
    }

    const intervalMs = parseInt(intervalInput.value);
    if (isNaN(intervalMs) || intervalMs < 100 || intervalMs > 5000) {
        alert("Please enter a valid interval between 100 and 5000 ms!");
        return;
    }
// Save interval to sessionStorage
    sessionStorage.setItem("intervalMs", intervalMs);
    voltageCard.style.display = selectedParams.includes("Voltage") ? "block" : "none";
    currentCard.style.display = selectedParams.includes("Current") ? "block" : "none";
    resistanceCard.style.display = selectedParams.includes("Resistance") ? "block" : "none";

    checkboxes.forEach(cb => { if (!selectedParams.includes(cb.value)) cb.disabled = true; });

    data = [];
    localStorage.removeItem("measurementData");

    startMeasurement(intervalMs);
});

// -----------------------------
// Stop Measurement
// -----------------------------
function stopMeasurement(completed = false) {
    if (!running) return;

    clearInterval(intervalId);
    running = false;
    sessionStorage.setItem("running", "false");
    startBtn.textContent = "Start";

    checkboxes.forEach(cb => cb.disabled = false);

    if (completed) {
        alert("✅ Measurement completed successfully!");
        if (data.length > 0) renderParameters(data[data.length - 1]);
    } else {
        alert("🛑 Measurement stopped by user!");
        if (data.length > 0) renderParameters(data[data.length - 1]); // keep last values visible
    }
}

stopBtn.addEventListener("click", () => stopMeasurement(false));

// -----------------------------
// Resume measurement on page load if running
// -----------------------------
document.addEventListener("DOMContentLoaded", () => {
    resetDisplay();

    // Restore interval value
    const savedInterval = sessionStorage.getItem("intervalMs");
    if (savedInterval) {
        intervalInput.value = savedInterval;
    }

    const runningFlag = sessionStorage.getItem("running") === "true";
    const savedData = JSON.parse(localStorage.getItem("measurementData")) || [];

    if (savedData.length > 0) {
        // Restore selected parameters
        selectedParams = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);

        voltageCard.style.display = selectedParams.includes("Voltage") ? "block" : "none";
        currentCard.style.display = selectedParams.includes("Current") ? "block" : "none";
        resistanceCard.style.display = selectedParams.includes("Resistance") ? "block" : "none";

        if (runningFlag) {
            // Use the saved interval to resume
            startMeasurement(parseInt(savedInterval) || 1000, savedData.length);
        } else {
            renderParameters(savedData[savedData.length - 1]);
        }
    }
});


// -----------------------------
// CSV Download
// -----------------------------
function downloadCSV() {
    const savedData = JSON.parse(localStorage.getItem("measurementData"));
    if (!savedData || savedData.length === 0) {
        alert("No data found!");
        return;
    }

    const headers = Object.keys(savedData[0]);
    const csvRows = [headers.join(",")];

    for (const row of savedData) {
        const values = headers.map(header => row[header]);
        csvRows.push(values.join(","));
    }

    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "measurement_data.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

document.getElementById("downloadBtn").addEventListener("click", downloadCSV);
