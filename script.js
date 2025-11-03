// // ---------- Modal Functions ----------
// function openModal(id) {
//   document.getElementById(id).style.display = "flex";
// }

// function closeModal(id) {
//   document.getElementById(id).style.display = "none";
// }

// ---------- Tab Switching ----------
function openConfigTab(event, tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.config-tab').forEach(tab => tab.style.display = 'none');
  event.currentTarget.classList.add('active');
  document.getElementById(tabId).style.display = 'block';
}

// ---------- Modal Open / Close ----------
function openModal(id) {
  document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
  if (id === 'deleteInstrumentModal') rowToDelete = null;
}

// ---------- Local Storage Helpers ----------
function saveToLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function loadFromLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

// ---------- INSTRUMENT CRUD ----------
let editingInstrumentRow = null;
let rowToDelete = null;

function renderInstruments() {
  const table = document.getElementById("instrumentTable");
  table.innerHTML = "";
  const instruments = loadFromLocalStorage("instruments");

  instruments.forEach((inst, i) => {
    const newRow = table.insertRow();
    newRow.innerHTML = `
      <td>${i + 1}</td>
      <td>${inst.name}</td>
      <td>${inst.address}</td>
      <td>${inst.serial}</td>
      <td>${inst.date}</td>
      <td>${inst.status}</td>
      <td>
        <button class="crud-btn edit" onclick="editInstrument(this)">Edit</button>
        <button class="crud-btn delete" onclick="deleteInstrument(this)">Delete</button>
      </td>`;
  });
}

function saveInstrument() {
  const inputs = document.querySelectorAll('#addInstrumentModal input');
  const name = inputs[0].value.trim();
  const address = inputs[1].value.trim();
  const serial = inputs[2].value.trim();
  const date = inputs[3].value.trim();
  const status = document.querySelector('#addInstrumentModal select').value;

  if (!name || !address || !serial || !date) {
    alert("Fill all fields");
    return;
  }

  const instruments = loadFromLocalStorage("instruments");
  instruments.push({ name, address, serial, date, status });
  saveToLocalStorage("instruments", instruments);

  renderInstruments();
  closeModal('addInstrumentModal');
  inputs.forEach(i => (i.value = ''));
}

function editInstrument(btn) {
  editingInstrumentRow = btn.closest('tr');
  const index = editingInstrumentRow.rowIndex - 1;
  const instruments = loadFromLocalStorage("instruments");
  const inst = instruments[index];

  const modal = document.getElementById('editInstrumentModal');
  const inputs = modal.querySelectorAll('input');
  const select = modal.querySelector('select');

  inputs[0].value = inst.name;
  inputs[1].value = inst.address;
  inputs[2].value = inst.serial;
  inputs[3].value = inst.date;
  select.value = inst.status;

  modal.dataset.index = index;
  openModal('editInstrumentModal');
}

function updateInstrument() {
  const modal = document.getElementById('editInstrumentModal');
  const index = modal.dataset.index;
  const inputs = modal.querySelectorAll('input');
  const select = modal.querySelector('select');

  const instruments = loadFromLocalStorage("instruments");
  instruments[index] = {
    name: inputs[0].value,
    address: inputs[1].value,
    serial: inputs[2].value,
    date: inputs[3].value,
    status: select.value
  };
  saveToLocalStorage("instruments", instruments);

  renderInstruments();
  closeModal('editInstrumentModal');
}

// ---------- DELETE ----------
// function deleteInstrument(button) {
//   rowToDelete = button.closest('tr');
//   openModal('deleteInstrumentModal');
// }

// document.getElementById('confirmDeleteUser').addEventListener('click', () => {
//   if (rowToDelete) {
//     const index = rowToDelete.rowIndex - 1;
//     const instruments = loadFromLocalStorage("instruments");
//     instruments.splice(index, 1);
//     saveToLocalStorage("instruments", instruments);
//     renderInstruments();
//     rowToDelete = null;
//   }
//   closeModal('deleteInstrumentModal');
// });

// ---------- USER CRUD ----------
let editingUserRow = null;

function renderUsers() {
  const table = document.getElementById("userTable");
  table.innerHTML = "";
  const users = loadFromLocalStorage("users");

  users.forEach((user, i) => {
    const newRow = table.insertRow();
    newRow.innerHTML = `
      <td>${i + 1}</td>
      <td>${user.username}</td>
      <td>${user.role}</td>
      <td>${user.status}</td>
      <td>
        <button class="crud-btn edit" onclick="editUser(this)">Edit</button>
        <button class="crud-btn delete" onclick="deleteUser(this)">Delete</button>
      </td>`;
  });
}

function saveUser() {
  const username = document.querySelector('#addUserModal input').value.trim();
  const selects = document.querySelectorAll('#addUserModal select');
  const role = selects[0].value;
  const status = selects[1].value;

  if (!username) {
    alert("Enter username");
    return;
  }

  const users = loadFromLocalStorage("users");
  users.push({ username, role, status });
  saveToLocalStorage("users", users);

  renderUsers();
  closeModal('addUserModal');
  document.querySelector('#addUserModal input').value = '';
}

function editUser(btn) {
  editingUserRow = btn.closest('tr');
  const index = editingUserRow.rowIndex - 1;
  const users = loadFromLocalStorage("users");
  const user = users[index];

  const modal = document.getElementById('editUserModal');
  const input = modal.querySelector('input');
  const selects = modal.querySelectorAll('select');

  input.value = user.username;
  selects[0].value = user.role;
  selects[1].value = user.status;

  modal.dataset.index = index;
  openModal('editUserModal');
}

function updateUser() {
  const modal = document.getElementById('editUserModal');
  const index = modal.dataset.index;
  const input = modal.querySelector('input');
  const selects = modal.querySelectorAll('select');

  const users = loadFromLocalStorage("users");
  users[index] = {
    username: input.value,
    role: selects[0].value,
    status: selects[1].value
  };
  saveToLocalStorage("users", users);

  renderUsers();
  closeModal('editUserModal');
}

let deleteType = null; // "user" or "instrument"

// ---------- DELETE INSTRUMENT ----------
function deleteInstrument(button) {
  rowToDelete = button.closest('tr');
  deleteType = "instrument";
  openModal('deleteInstrumentModal');
}

document.getElementById('confirmDeleteInstrument').addEventListener('click', () => {
  if (rowToDelete && deleteType === "instrument") {
    const index = rowToDelete.rowIndex - 1;
    const instruments = JSON.parse(localStorage.getItem("instruments")) || [];
    instruments.splice(index, 1);
    localStorage.setItem("instruments", JSON.stringify(instruments));
    rowToDelete = null;
    deleteType = null;
    renderInstruments();
  }
  closeModal('deleteInstrumentModal');
});

// ---------- DELETE USER ----------
function deleteUser(button) {
  rowToDelete = button.closest('tr');
  deleteType = "user";
  openModal('deleteUserModal');
}

document.getElementById('confirmDeleteUser').addEventListener('click', () => {
  if (rowToDelete && deleteType === "user") {
    const index = rowToDelete.rowIndex - 1;
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    rowToDelete = null;
    deleteType = null;
    renderUsers();
  }
  closeModal('deleteUserModal');
});
// ---------- INITIALIZE ----------
document.addEventListener('DOMContentLoaded', () => {
  renderInstruments();
  renderUsers();
});


function openPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('page-active'));
  document.getElementById(pageId).classList.add('page-active');
}

// ---------- Page Navigation ----------
function showPage(pageId, btn) {
  // Hide all pages
  const pages = document.querySelectorAll(".page");
  pages.forEach(p => p.classList.remove("active"));

  // Show selected page
  document.getElementById(pageId).classList.add("active");

  // Optional: highlight active sidebar button
  const sidebarButtons = document.querySelectorAll(".sidebar button");
  sidebarButtons.forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
}

// ---------- Config Tabs ----------
function openConfigTab(event, tabId) {
  // Hide all tabs
  document.querySelectorAll(".config-tab").forEach(tab => tab.style.display = "none");
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  // Show active tab
  document.getElementById(tabId).style.display = "block";
  event.currentTarget.classList.add("active");
}

// Update status dynamically
function setConnectionStatus(isConnected) {
  const status = document.getElementById("connectionStatus");
  status.textContent = isConnected ? "Connected" : "Disconnected";
  status.style.color = isConnected ? "green" : "red";
}

// Live Date & Time Clock
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent =
    now.toLocaleDateString() + " " + now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// Example status call:
setConnectionStatus(false); // default disconnected
// setConnectionStatus(true); // call this when connected

//---------------------------------//

let allReports = []; // { file, fileDate }

// Load PDFs
document.getElementById("reportFiles").addEventListener("change", function(e){
  allReports = [];

  Array.from(e.target.files).forEach(file => {
    if (file.name.toLowerCase().endsWith(".pdf")) {

      // Try to extract any date pattern from filename
      let name = file.name;

      // Supported formats: YYYY-MM-DD or DD-MM-YYYY or YYYY_MM_DD
      let match = name.match(/\d{4}[-_]\d{2}[-_]\d{2}/) || name.match(/\d{2}[-_]\d{2}[-_]\d{4}/);

      let fileDate = match ? match[0] : "";

      // Replace _ with -
      fileDate = fileDate.replace(/_/g, "-");

      // Convert DD-MM-YYYY → YYYY-MM-DD
      if (fileDate.match(/^\d{2}-\d{2}-\d{4}$/)) {
        let p = fileDate.split("-");
        fileDate = `${p[2]}-${p[1]}-${p[0]}`;
      }

      allReports.push({ file, fileDate });
    }
  });

  displayReports(allReports);
});

// Display PDF list
function displayReports(files) {
  const list = document.getElementById("reportList");
  list.innerHTML = "";

  if(files.length === 0){
    list.innerHTML = "<li>No reports found</li>";
    return;
  }

  files.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.file.name}  (${item.fileDate || "No Date"})`;
    li.onclick = () => showPDF(item.file);
    list.appendChild(li);
  });
}

// Show PDF
function showPDF(file) {
  const url = URL.createObjectURL(file);
  document.getElementById("pdfViewer").innerHTML = `<iframe src="${url}" width="100%" height="100%"></iframe>`;
}

// Filter by name + extracted date
function filterReports() {
  const nameFilter = document.getElementById("reportName").value.toLowerCase();
  const dateFilter = document.getElementById("reportDate").value; // yyyy-mm-dd

  const filtered = allReports.filter(item => {
    const matchesName = item.file.name.toLowerCase().includes(nameFilter);
    const matchesDate = dateFilter ? item.fileDate === dateFilter : true;
    return matchesName && matchesDate;
  });

  displayReports(filtered);
}

//-----------------------------------------------------//
// ---------- Shift Dropdown Logic ----------
document.addEventListener("DOMContentLoaded", () => {
  const shiftDropdown = document.getElementById("shiftDropdown");
  const shiftTime = document.getElementById("shiftTime");
  const shiftOperator = document.getElementById("shiftOperator");
  const shiftCount = document.getElementById("shiftCount");

  if (shiftDropdown) {
    const shiftData = {
      1: { time: "06:00 AM - 02:00 PM", operator: "John Doe", count: 120 },
      2: { time: "02:00 PM - 10:00 PM", operator: "Emily Smith", count: 140 },
      3: { time: "10:00 PM - 06:00 AM", operator: "Michael Lee", count: 100 },
    };

    shiftDropdown.addEventListener("change", () => {
      const shift = shiftDropdown.value;
      if (shiftData[shift]) {
        shiftTime.textContent = shiftData[shift].time;
        shiftOperator.textContent = shiftData[shift].operator;
        shiftCount.textContent = shiftData[shift].count;
      } else {
        shiftTime.textContent = "--";
        shiftOperator.textContent = "--";
        shiftCount.textContent = "--";
      }
    });
  }
});
function openReportFile() {
  const fileInput = document.getElementById('reportFile');
  const file = fileInput.files[0];

  if (!file) {
    alert('Please select a report file to view.');
    return;
  }

  document.getElementById('fileName').textContent = `Selected File: ${file.name}`;

  // Create a blob URL to open the file in a new tab
  const fileURL = URL.createObjectURL(file);
  window.open(fileURL, '_blank');
}

function applyDateFilter() {
  const from = document.getElementById('fromDate').value;
  const to = document.getElementById('toDate').value;

  if (!from || !to) {
    alert('Please select both From and To dates.');
    return;
  }

  document.getElementById('filterStatus').textContent = `Filtered reports from ${from} to ${to}`;
}
const productionData = {
  "PN-001": { pass: 120, fail: 15 },
  "PN-002": { pass: 90, fail: 30 },
  "PN-003": { pass: 150, fail: 10 },
};

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const partSelect = document.getElementById("partSelect");
  const passCount = document.getElementById("passCount");
  const failCount = document.getElementById("failCount");
  const totalCount = document.getElementById("totalCount");
  const downloadBtn = document.querySelector(".btn-download");

  // Update stats when part changes
  partSelect.addEventListener("change", () => {
    const selectedPart = partSelect.value;

    if (selectedPart && productionData[selectedPart]) {
      const { pass, fail } = productionData[selectedPart];
      const total = pass + fail;

      passCount.textContent = pass;
      failCount.textContent = fail;
      totalCount.textContent = total;
    } else {
      // Reset if no selection
      passCount.textContent = "-";
      failCount.textContent = "-";
      totalCount.textContent = "-";
    }
  });

  // Download PDF logic
  downloadBtn.addEventListener("click", () => {
    const selectedPart = partSelect.value;

    if (!selectedPart) {
      alert("Please select a part number before downloading the report!");
      return;
    }

    const { pass, fail } = productionData[selectedPart];
    const total = pass + fail;

    // Generate PDF using jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Production Report", 20, 20);

    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text(`Part Number: ${selectedPart}`, 20, 40);
    doc.text(`Pass Count: ${pass}`, 20, 55);
    doc.text(`Fail Count: ${fail}`, 20, 70);
    doc.text(`Total Production: ${total}`, 20, 85);

    doc.setDrawColor(0, 122, 255);
    doc.line(20, 90, 190, 90);

    doc.save(`${selectedPart}_Production_Report.pdf`);
  });
});
// ✅ Save settings to local storage
function saveSettings() {
  const settings = {
    voltageMin: document.getElementById('voltageMin').value,
    voltageMax: document.getElementById('voltageMax').value,
    currentMin: document.getElementById('currentMin').value,
    currentMax: document.getElementById('currentMax').value,
    resistanceMin: document.getElementById('resistanceMin').value,
    resistanceMax: document.getElementById('resistanceMax').value,
    alarmDelay: document.getElementById('alarmDelay').value
  };

  localStorage.setItem('systemSettings', JSON.stringify(settings));
  alert('✅ Settings saved successfully!');
}

// ✅ Load settings from local storage
function loadSettings() {
  const storedSettings = localStorage.getItem('systemSettings');
  if (storedSettings) {
    const settings = JSON.parse(storedSettings);
    document.getElementById('voltageMin').value = settings.voltageMin || '';
    document.getElementById('voltageMax').value = settings.voltageMax || '';
    document.getElementById('currentMin').value = settings.currentMin || '';
    document.getElementById('currentMax').value = settings.currentMax || '';
    document.getElementById('resistanceMin').value = settings.resistanceMin || '';
    document.getElementById('resistanceMax').value = settings.resistanceMax || '';
    document.getElementById('alarmDelay').value = settings.alarmDelay || '';
  }
}

// ✅ Reset all settings (clear inputs + localStorage)
function resetSettings() {
  if (confirm('Are you sure you want to reset all settings?')) {
    localStorage.removeItem('systemSettings');
    document.querySelectorAll('#settings input').forEach(input => input.value = '');
    alert('♻ All settings have been reset!');
  }
}

// ✅ Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();

  const saveBtn = document.getElementById('saveBtn');
  const resetBtn = document.getElementById('resetBtn');

  if (saveBtn) saveBtn.addEventListener('click', saveSettings);
  if (resetBtn) resetBtn.addEventListener('click', resetSettings);
});

const intervalInput = document.getElementById("intervalInput");

function getIntervalValue() {
  return parseInt(intervalInput.value) || 1000; // fallback to 1000 ms
}

//////////////////////////////////
// ✅ Get latest measurement data
const lastData = JSON.parse(sessionStorage.getItem("readings")) || null;
const savedChecks = JSON.parse(sessionStorage.getItem("selectedParams")) || {};
const isRunning = sessionStorage.getItem("isRunning") === "true" || lastData !== null;

function updateDisplay(field, checked) {
  const el = document.getElementById("show" + field.charAt(0).toUpperCase() + field.slice(1));
  el.innerText = checked && lastData && lastData[field] ? lastData[field] : "--";
}

document.querySelectorAll(".paramCheck").forEach(cb => {
  const field = cb.dataset.field;

  if (!isRunning && lastData === null) {
    cb.disabled = true;
    updateDisplay(field, false);
    return;
  }

  cb.disabled = false;

  if (savedChecks[field] || (lastData && lastData[field])) cb.checked = true;

  updateDisplay(field, cb.checked);

  cb.addEventListener("change", () => {
    savedChecks[field] = cb.checked;
    sessionStorage.setItem("selectedParams", JSON.stringify(savedChecks));
    updateDisplay(field, cb.checked);
  });
});

sessionStorage.setItem("selectedParams", JSON.stringify(savedChecks));
//   /////////////////////
/////////////////



// Load saved checkbox selections
// Load saved checkbox selections
// Load previously selected parameters from sessionStorage




// let intervalId = null;
// // === GLOBAL VARIABLES ===
// let liveChart;
// let liveData = { labels: [], voltage: [], current: [], resistance: [] };
// let timeCounter = 0;
// let liveRunning = false;
// let liveInterval;

// random generator (works)
function rand(min, max) { 
  return (Math.random() * (max - min) + min).toFixed(2);
}

// ✅ RUN MEASUREMENT LOOP (shared for all pages)
function runMeasurement() {

  let V = rand(218, 242); // small variation

  // Choose realistic resistance between 50–200 Ω
  let R = rand(50, 200);

  // Compute current from Ohm’s law (I = V / R)
  let I = (V / R).toFixed(3);

  let resistance = R + " Ω";
  let current = I+ " A";
  let voltage = V+ " V";
  let result = Math.random() > 0.5 ? "PASS" : "FAIL";

// function runMeasurement() {
//   // Pick a random resistance between 50–200 Ω
//   let resistance = rand(50, 200) + " Ω";

//   // Pick a random current between 1–10 A (with decimals)
//   let current = (Math.random() * 9 + 1)+ " A";

//   // Compute voltage using Ohm’s law
//   let voltage = (I * R)+ " V";

//   let result = Math.random() > 0.5 ? "PASS" : "FAIL";

  // Add proper units
  // let voltage = `${V} V`;
  // let current = `${I} A`;
  // let resistance = `${R.toFixed(2)} Ω`;

  // Optionally, derive result based on limits
  // const result = (V >= 210 && V <= 245) ? "PASS" : "FAIL";

  // save to session
  sessionStorage.setItem("voltage", voltage);
  sessionStorage.setItem("current", current);
  sessionStorage.setItem("resistance", resistance);
  sessionStorage.setItem("result", result);

    // Update subheader values (remove units)
  // if (document.getElementById("subVoltageValue"))
  //   document.getElementById("subVoltageValue").innerText = voltage.replace(" V","");
  
  // if (document.getElementById("subCurrentValue"))
  //   document.getElementById("subCurrentValue").innerText = current.replace(" A","");

  // if (document.getElementById("subResistanceValue"))
  //   document.getElementById("subResistanceValue").innerText = resistance.replace(" Ω","");
  
  

updateIfVisible("subVoltageValue", voltage.replace(" V",""));
updateIfVisible("subCurrentValue", current.replace(" A",""));
updateIfVisible("subResistanceValue", resistance.replace(" Ω",""));
// Apply visibility again (THIS is what fixes the problem)
  applySelectedParameters();
  updateUI(); // update wherever we are
}

  function updateIfVisible(id, newValue) {
  const el = document.getElementById(id);
  if (el && el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden') {
    el.innerText = newValue;
  }
}




// ================= PAGE SWITCH HANDLER =================
function showPage(pageId, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  // Highlight current button
  document.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  // Handle Live Trend page activation
  if (pageId === "live") {
    const isRunning = sessionStorage.getItem("isRunning") === "true";
    if (isRunning) startLiveTrend();
  } else {
    stopLiveTrend();
  }
}


// ================= LIVE TREND CONTROL =================
function startLiveTrend() {
  if (liveRunning) return;
  liveRunning = true;

  // Reset data arrays
  liveData = {
    labels: [],
    voltage: [],
    current: [],
    resistance: [],
    xyX: [],
    xyY: []
  };
  timeCounter = 0;

  // Initialize chart
  initLiveChart();

  // Start periodic data update
  liveInterval = setInterval(runMeasurement, 1000);
}

function stopLiveTrend() {
  liveRunning = false;
  clearInterval(liveInterval);
  liveInterval = null;
}


// ================= CHART INITIALIZATION =================
function initLiveChart() {
  const ctx = document.getElementById("liveChart")?.getContext("2d");
  if (!ctx) return;

  if (liveChart) liveChart.destroy();

  if (plotMode === "standard") {
    liveChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: liveData.labels,
        datasets: [
          {
            label: "Voltage (V)",
            data: liveData.voltage,
            borderColor: "red",
            borderWidth: 2,
            tension: 0.3
          },
          {
            label: "Current (A)",
            data: liveData.current,
            borderColor: "blue",
            borderWidth: 2,
            tension: 0.3
          },
          {
            label: "Resistance (Ω)",
            data: liveData.resistance,
            borderColor: "green",
            borderWidth: 2,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        scales: {
          x: { title: { display: true, text: "Time (s)" } },
          y: { title: { display: true, text: "Value" } }
        }
      }
    });
  } else {
    liveChart = new Chart(ctx, {
      type: "scatter",
      data: {
        labels: [],
        datasets: [
          {
            label: "X–Y Plot",
            data: [],
            borderColor: "purple",
            backgroundColor: "rgba(128,0,128,0.2)",
            showLine: true,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        scales: {
          x: { title: { display: true, text: "X Value" } },
          y: { title: { display: true, text: "Y Value" } }
        }
      }
    });
  }
}


// ================= CHART UPDATE =================
function updateLiveChart(voltage, current, resistance, selected) {
  timeCounter++;

  if (plotMode === "standard") {
    liveData.labels.push(timeCounter);

    if (selected.voltage) liveData.voltage.push(voltage);
    if (selected.current) liveData.current.push(current);
    if (selected.resistance) liveData.resistance.push(resistance);

    if (liveData.labels.length > 30) {
      liveData.labels.shift();
      if (selected.voltage) liveData.voltage.shift();
      if (selected.current) liveData.current.shift();
      if (selected.resistance) liveData.resistance.shift();
    }

  } else if (plotMode === "xy") {
    const xParam = document.getElementById("xSelect").value;
    const yParam = document.getElementById("ySelect").value;

    const xValue = { voltage, current, resistance }[xParam];
    const yValue = { voltage, current, resistance }[yParam];

    liveData.xyX.push(xValue);
    liveData.xyY.push(yValue);

    if (liveData.xyX.length > 30) {
      liveData.xyX.shift();
      liveData.xyY.shift();
    }

    liveChart.data.datasets[0].data = liveData.xyX.map((x, i) => ({ x, y: liveData.xyY[i] }));
  }

  liveChart.update();
}


// ================= MODE HANDLERS =================
function onGraphTypeChange() {
  plotMode = document.getElementById("graphType").value;
  const xyBox = document.getElementById("xyAxisSelection");
  xyBox.style.display = (plotMode === "xy") ? "block" : "none";
  if (plotMode === "xy") populateXYDropdowns();
  initLiveChart();
}

function populateXYDropdowns() {
  const xSelect = document.getElementById("xSelect");
  const ySelect = document.getElementById("ySelect");

  const selected = JSON.parse(localStorage.getItem("selectedParams")) || {
    voltage: true,
    current: true,
    resistance: true
  };

  const availableParams = [];
  if (selected.voltage) availableParams.push("Voltage");
  if (selected.current) availableParams.push("Current");
  if (selected.resistance) availableParams.push("Resistance");

  xSelect.innerHTML = "";
  ySelect.innerHTML = "";
  availableParams.forEach(p => {
    const optX = document.createElement("option");
    const optY = document.createElement("option");
    optX.value = optY.value = p.toLowerCase();
    optX.textContent = optY.textContent = p;
    xSelect.appendChild(optX);
    ySelect.appendChild(optY);
  });

  if (availableParams.length > 1) ySelect.selectedIndex = 1;
}


// ================= MEASUREMENT UPDATE =================
function updateUI() {
  const voltageStr = sessionStorage.getItem("voltage") || "0 V";
  const currentStr = sessionStorage.getItem("current") || "0 A";
  const resistanceStr = sessionStorage.getItem("resistance") || "0 Ω";
  const result = sessionStorage.getItem("result") || "--";

  const voltage = parseFloat(voltageStr);
  const current = parseFloat(currentStr);
  const resistance = parseFloat(resistanceStr);

  const selected = JSON.parse(localStorage.getItem("selectedParams")) || {
    voltage: true,
    current: true,
    resistance: true
  };

  if (document.getElementById("voltageValue")) document.getElementById("voltageValue").innerText = voltageStr;
  if (document.getElementById("currentValue")) document.getElementById("currentValue").innerText = currentStr;
  if (document.getElementById("resistanceValue")) document.getElementById("resistanceValue").innerText = resistanceStr;
  if (document.getElementById("resultValue")) document.getElementById("resultValue").innerText = result;

  const livePage = document.getElementById("live");
  if (liveRunning && liveChart && livePage && livePage.classList.contains("active")) {
    updateLiveChart(voltage, current, resistance, selected);
  }
}


// ================= START/STOP MEASUREMENT =================
document.getElementById("startBtn")?.addEventListener("click", () => {
  if (intervalId) return;
  sessionStorage.setItem("isRunning", "true");
  sessionStorage.setItem("wasStoppedByUser", "false");

  intervalId = setInterval(runMeasurement, 1000);
  document.getElementById("startBtn").disabled = true;
  document.getElementById("stopBtn").disabled = false;

  startLiveTrend();
});

document.getElementById("stopBtn")?.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  sessionStorage.setItem("isRunning", "false");
  sessionStorage.setItem("wasStoppedByUser", "true");

  document.getElementById("startBtn").disabled = false;
  document.getElementById("stopBtn").disabled = true;
  stopLiveTrend();
});


// ================= PARAMETER SELECTION SAVE =================
document.getElementById("saveBtn")?.addEventListener("click", () => {
  const selectedParams = {};
  document.querySelectorAll(".paramCheck").forEach(chk => {
    const field = chk.getAttribute("data-field");
    selectedParams[field] = chk.checked;
  });
  localStorage.setItem("selectedParams", JSON.stringify(selectedParams));
  applySelectedParameters();
});

function loadSavedParams() {
  const saved = JSON.parse(localStorage.getItem("selectedParams")) || {};
  document.querySelectorAll(".paramCheck").forEach(chk => {
    const field = chk.getAttribute("data-field");
    chk.checked = saved[field] || false;
  });
}
loadSavedParams();


// ================= INIT ON PAGE LOAD =================
document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("liveChart");
  if (ctx) initLiveChart();
  if (sessionStorage.getItem("isRunning") === "true" && sessionStorage.getItem("wasStoppedByUser") === "false") {
    if (!intervalId) intervalId = setInterval(runMeasurement, 1000);
    startLiveTrend();
  }
  updateUI();
});


// // === UPDATE LIVE CHART DATA ===
// function updateLiveChart(voltage, current, resistance, selected) {
//   timeCounter++;

//   // Add new X label
//   liveData.labels.push(timeCounter);

//   // Add only selected datasets
//   if (selected.voltage) liveData.voltage.push(voltage);
//   if (selected.current) liveData.current.push(current);
//   if (selected.resistance) liveData.resistance.push(resistance);

//   // Maintain array lengths (keep last 30)
//   if (liveData.labels.length > 30) {
//     liveData.labels.shift();
//     if (selected.voltage) liveData.voltage.shift();
//     if (selected.current) liveData.current.shift();
//     if (selected.resistance) liveData.resistance.shift();
//   }

//   // ✅ Toggle dataset visibility dynamically
//   liveChart.data.datasets.forEach(ds => {
//     if (ds.label === "Voltage") ds.hidden = !selected.voltage;
//     if (ds.label === "Current") ds.hidden = !selected.current;
//     if (ds.label === "Resistance") ds.hidden = !selected.resistance;
//   });

//   liveChart.update();
// }



// // === INITIALIZE LIVE CHART ===
// function initLiveChart() {
//   const ctx = document.getElementById("liveChart").getContext("2d");

//   // Destroy old chart if already exists
//   if (liveChart) {
//     liveChart.destroy();
//   }

//   liveChart = new Chart(ctx, {
//     type: "line",
//     data: {
//       labels: liveData.labels,
//       datasets: [
//         {
//           label: "Voltage (V)",
//           data: liveData.voltage,
//           borderColor: "red",
//           borderWidth: 2,
//           tension: 0.3
//         },
//         {
//           label: "Current (A)",
//           data: liveData.current,
//           borderColor: "blue",
//           borderWidth: 2,
//           tension: 0.3
//         },
//         {
//           label: "Resistance (Ω)",
//           data: liveData.resistance,
//           borderColor: "green",
//           borderWidth: 2,
//           tension: 0.3
//         }
//       ]
//     },
//     options: {
//       responsive: true,
//       maintainAspectRatio: false,
//       animation: false,
//       scales: {
//         x: { title: { display: true, text: "Time (s)" } },
//         y: { title: { display: true, text: "Value" } }
//       },
//       plugins: {
//         legend: { position: "top" }
//       }
//     }
//   });
// }


// // === UPDATE LIVE CHART DATA ===
// function updateLiveChart(voltage, current, resistance) {
//   timeCounter++;
//   liveData.labels.push(timeCounter);
//   liveData.voltage.push(voltage);
//   liveData.current.push(current);
//   liveData.resistance.push(resistance);

//   // Keep last 30 points
//   if (liveData.labels.length > 30) {
//     liveData.labels.shift();
//     liveData.voltage.shift();
//     liveData.current.shift();
//     liveData.resistance.shift();
//   }

//   liveChart.update();
// }

// ================= GLOBAL VARIABLES =================
let liveChart;
let liveData = {};
let plotMode = "standard"; // "standard" or "xy"
let liveRunning = false;
let timeCounter = 0;
let liveInterval = null;
let intervalId = null; // for measurement timer


// ================= PAGE SWITCH HANDLER =================
function showPage(pageId, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");

  // Highlight current button
  document.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  // Handle Live Trend page activation
  if (pageId === "live") {
    const isRunning = sessionStorage.getItem("isRunning") === "true";
    if (isRunning) startLiveTrend();
  } else {
    stopLiveTrend();
  }
}


// ================= LIVE TREND CONTROL =================
function startLiveTrend() {
  if (liveRunning) return;
  liveRunning = true;

  // Reset data arrays
  liveData = {
    labels: [],
    voltage: [],
    current: [],
    resistance: [],
    xyX: [],
    xyY: []
  };
  timeCounter = 0;

  // Initialize chart
  initLiveChart();

  // Start periodic data update
  liveInterval = setInterval(runMeasurement, 1000);
}

function stopLiveTrend() {
  liveRunning = false;
  clearInterval(liveInterval);
  liveInterval = null;
}


// ================= CHART INITIALIZATION =================
function initLiveChart() {
  const ctx = document.getElementById("liveChart")?.getContext("2d");
  if (!ctx) return;

  if (liveChart) liveChart.destroy();

  if (plotMode === "standard") {
    liveChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: liveData.labels,
        datasets: [
          {
            label: "Voltage (V)",
            data: liveData.voltage,
            borderColor: "red",
            borderWidth: 2,
            tension: 0.3
          },
          {
            label: "Current (A)",
            data: liveData.current,
            borderColor: "blue",
            borderWidth: 2,
            tension: 0.3
          },
          {
            label: "Resistance (Ω)",
            data: liveData.resistance,
            borderColor: "green",
            borderWidth: 2,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        scales: {
          x: { title: { display: true, text: "Time (s)" } },
          y: { title: { display: true, text: "Value" } }
        }
      }
    });
  } else {
    liveChart = new Chart(ctx, {
      type: "scatter",
      data: {
        labels: [],
        datasets: [
          {
            label: "X–Y Plot",
            data: [],
            borderColor: "purple",
            backgroundColor: "rgba(128,0,128,0.2)",
            showLine: true,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        scales: {
          x: { title: { display: true, text: "X Value" } },
          y: { title: { display: true, text: "Y Value" } }
        }
      }
    });
  }
}


// ================= CHART UPDATE =================
function updateLiveChart(voltage, current, resistance, selected) {
  timeCounter++;

  if (plotMode === "standard") {
    liveData.labels.push(timeCounter);

    if (selected.voltage) liveData.voltage.push(voltage);
    if (selected.current) liveData.current.push(current);
    if (selected.resistance) liveData.resistance.push(resistance);

    if (liveData.labels.length > 30) {
      liveData.labels.shift();
      if (selected.voltage) liveData.voltage.shift();
      if (selected.current) liveData.current.shift();
      if (selected.resistance) liveData.resistance.shift();
    }

  } else if (plotMode === "xy") {
    const xParam = document.getElementById("xSelect").value;
    const yParam = document.getElementById("ySelect").value;

    const xValue = { voltage, current, resistance }[xParam];
    const yValue = { voltage, current, resistance }[yParam];

    liveData.xyX.push(xValue);
    liveData.xyY.push(yValue);

    if (liveData.xyX.length > 30) {
      liveData.xyX.shift();
      liveData.xyY.shift();
    }

    liveChart.data.datasets[0].data = liveData.xyX.map((x, i) => ({ x, y: liveData.xyY[i] }));
  }

  liveChart.update();
}


// ================= MODE HANDLERS =================
function onGraphTypeChange() {
  plotMode = document.getElementById("graphType").value;
  const xyBox = document.getElementById("xyAxisSelection");
  xyBox.style.display = (plotMode === "xy") ? "block" : "none";
  if (plotMode === "xy") populateXYDropdowns();
  initLiveChart();
}

function populateXYDropdowns() {
  const xSelect = document.getElementById("xSelect");
  const ySelect = document.getElementById("ySelect");

  const selected = JSON.parse(localStorage.getItem("selectedParams")) || {
    voltage: true,
    current: true,
    resistance: true
  };

  const availableParams = [];
  if (selected.voltage) availableParams.push("Voltage");
  if (selected.current) availableParams.push("Current");
  if (selected.resistance) availableParams.push("Resistance");

  xSelect.innerHTML = "";
  ySelect.innerHTML = "";
  availableParams.forEach(p => {
    const optX = document.createElement("option");
    const optY = document.createElement("option");
    optX.value = optY.value = p.toLowerCase();
    optX.textContent = optY.textContent = p;
    xSelect.appendChild(optX);
    ySelect.appendChild(optY);
  });

  if (availableParams.length > 1) ySelect.selectedIndex = 1;
}


// ================= MEASUREMENT UPDATE =================
function updateUI() {
  const voltageStr = sessionStorage.getItem("voltage") || "0 V";
  const currentStr = sessionStorage.getItem("current") || "0 A";
  const resistanceStr = sessionStorage.getItem("resistance") || "0 Ω";
  const result = sessionStorage.getItem("result") || "--";

  const voltage = parseFloat(voltageStr);
  const current = parseFloat(currentStr);
  const resistance = parseFloat(resistanceStr);

  const selected = JSON.parse(localStorage.getItem("selectedParams")) || {
    voltage: true,
    current: true,
    resistance: true
  };

  if (document.getElementById("voltageValue")) document.getElementById("voltageValue").innerText = voltageStr;
  if (document.getElementById("currentValue")) document.getElementById("currentValue").innerText = currentStr;
  if (document.getElementById("resistanceValue")) document.getElementById("resistanceValue").innerText = resistanceStr;
  if (document.getElementById("resultValue")) document.getElementById("resultValue").innerText = result;

  const livePage = document.getElementById("live");
  if (liveRunning && liveChart && livePage && livePage.classList.contains("active")) {
    updateLiveChart(voltage, current, resistance, selected);
  }
}


// ================= START/STOP MEASUREMENT =================
document.getElementById("startBtn")?.addEventListener("click", () => {
  if (intervalId) return;
  sessionStorage.setItem("isRunning", "true");
  sessionStorage.setItem("wasStoppedByUser", "false");

  intervalId = setInterval(runMeasurement, 1000);
  document.getElementById("startBtn").disabled = true;
  document.getElementById("stopBtn").disabled = false;

  startLiveTrend();
});

document.getElementById("stopBtn")?.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  sessionStorage.setItem("isRunning", "false");
  sessionStorage.setItem("wasStoppedByUser", "true");

  document.getElementById("startBtn").disabled = false;
  document.getElementById("stopBtn").disabled = true;
  stopLiveTrend();
});


// ================= PARAMETER SELECTION SAVE =================
document.getElementById("saveBtn")?.addEventListener("click", () => {
  const selectedParams = {};
  document.querySelectorAll(".paramCheck").forEach(chk => {
    const field = chk.getAttribute("data-field");
    selectedParams[field] = chk.checked;
  });
  localStorage.setItem("selectedParams", JSON.stringify(selectedParams));
  applySelectedParameters();
});

function loadSavedParams() {
  const saved = JSON.parse(localStorage.getItem("selectedParams")) || {};
  document.querySelectorAll(".paramCheck").forEach(chk => {
    const field = chk.getAttribute("data-field");
    chk.checked = saved[field] || false;
  });
}
loadSavedParams();


// ================= INIT ON PAGE LOAD =================
document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("liveChart");
  if (ctx) initLiveChart();
  if (sessionStorage.getItem("isRunning") === "true" && sessionStorage.getItem("wasStoppedByUser") === "false") {
    if (!intervalId) intervalId = setInterval(runMeasurement, 1000);
    startLiveTrend();
  }
  updateUI();
});
///////////////////////////////////////////



document.getElementById('homeBtn').addEventListener('click', () => {
  window.location.href = "home.html";
});

/* =========================================================
   🧱 PRODUCTION OVERVIEW PAGE LOGIC
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const partSelect = document.getElementById("partSelect");
  const passCount = document.getElementById("passCount");
  const failCount = document.getElementById("failCount");
  const totalCount = document.getElementById("totalCount");
  const downloadBtn = document.querySelector(".btn-download");
  const ctx = document.getElementById("productionChart");
  // Only run this logic if we're on the Production page
  if (!partSelect || !ctx) return;
  let chartInstance = null;
  // 📊 Function to create stacked bar chart
  function createProductionChart(dates, passData, failData) {
    if (chartInstance) chartInstance.destroy();
    chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: dates,
        datasets: [
          {
            label: 'Pass',
            data: passData,
            backgroundColor: '#4CAF50',
            borderWidth: 1
          },
          {
            label: 'Fail',
            data: failData,
            backgroundColor: '#F44336',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: {
            display: true,
            text: 'Production Pass/Fail by Date',
            font: { size: 18 }
          },
          tooltip: {
            mode: 'index',
            intersect: false
          },
          datalabels: {
            display: true,
            color: '#000',
            font: { weight: 'bold' },
            formatter: function(value) {
              return value;
            }
          }
        },
        interaction: { mode: 'nearest', axis: 'x', intersect: false },
        scales: {
          x: { stacked: true, title: { display: true, text: 'Date' } },
          y: { stacked: true, title: { display: true, text: 'Total Count' } }
        }
      },
      plugins: [ChartDataLabels]
    });
  }
  // 📁 Handle Excel file upload
  document.getElementById("excelFile").addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (event) {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(sheet);
      // Extract Date, Pass, Fail
      const dates = [];
      const passCounts = [];
      const failCounts = [];
      jsonData.forEach(row => {
        dates.push(row["Date"]);
        passCounts.push(row["Pass"]);
        failCounts.push(row["Fail"]);
      });
      const totalPass = passCounts.reduce((a, b) => a + b, 0);
      const totalFail = failCounts.reduce((a, b) => a + b, 0);
      passCount.textContent = totalPass;
      failCount.textContent = totalFail;
      totalCount.textContent = totalPass + totalFail;
      createProductionChart(dates, passCounts, failCounts);
    };
    reader.readAsArrayBuffer(file);
  });
  // 🧾 Download PDF
  downloadBtn.addEventListener("click", () => {
    if (!chartInstance) {
      alert("Please upload an Excel file first!");
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "landscape" });
    doc.setFontSize(18);
    doc.text("Production Report", 14, 20);
    const chartImage = chartInstance.toBase64Image();
    doc.addImage(chartImage, "PNG", 14, 30, 260, 120);
    const totalP = passCount.textContent;
    const totalF = failCount.textContent;
    const total = totalCount.textContent;
    doc.setFontSize(14);
    doc.text(`Pass: ${totalP}`, 20, 165);
    doc.text(`Fail: ${totalF}`, 70, 165);
    doc.text(`Total: ${total}`, 120, 165);
    doc.save("Production_Report.pdf");
  });
});
// ===============================
// 📊 MONTHLY REPORT (Excel Upload)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const excelInput = document.getElementById("excelFile");
  const chartCanvas = document.getElementById("reportChart");
  let reportChart = null;
  if (!excelInput) return;
  excelInput.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return alert("Please choose an Excel file!");
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: "array" });
    const sheetName = workbook.SheetNames[0];
    const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
    // Expected columns: Date | Pass | Fail
    const dates = [];
    const passCounts = [];
    const failCounts = [];
    sheet.forEach((row) => {
  let date = row["Date"] || row["date"] || row["Day"] || row["day"];
  if (date) {
    // Convert Excel date serials or JS Date objects to string
    if (date instanceof Date) {
      date = date.toISOString().split("T")[0]; // YYYY-MM-DD
    } else if (typeof date === "number") {
      // Excel stores dates as numbers, convert to JS Date
      const excelEpoch = new Date(Date.UTC(1899, 11, 30));
      const jsDate = new Date(excelEpoch.getTime() + date * 24*60*60*1000);
      date = jsDate.toISOString().split("T")[0];
    } else {
      date = date.toString(); // fallback
    }
    dates.push(date);
  }
  passCounts.push(parseInt(row["Pass"] || 0));
  failCounts.push(parseInt(row["Fail"] || 0));
});
    // Destroy old chart if exists
    if (reportChart) reportChart.destroy();
    const ctx = chartCanvas.getContext("2d");
    reportChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: dates,
        datasets: [
          {
            label: "Pass",
            data: passCounts,
            backgroundColor: "#4CAF50",
            stack: "Stack 0"
          },
          {
            label: "Fail",
            data: failCounts,
            backgroundColor: "#F44336",
            stack: "Stack 0"
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: "Monthly Production Report (Pass vs Fail)",
            font: { size: 18 }
          },
          legend: { position: "top" },
          tooltip: { enabled: true },
          datalabels: {
            color: "black",
            anchor: "start",
            align: "center",
            textAlign: 'center',   // centers the value
            formatter: (value) => value
          }
        },
        scales: {
          x: {
            title: { display: true, text: "Date" },
            stacked: true
          },
          y: {
            title: { display: true, text: "Total Units" },
            stacked: true,
            beginAtZero: true
          }
        }
      },
      plugins: [ChartDataLabels]
    });
  });
});

// function applySelectedParameters() {
//   const selected = JSON.parse(localStorage.getItem("selectedParams")) || {};

//   // Subheader elements
//   const subVoltage = document.getElementById("subVoltage");
//   const subCurrent = document.getElementById("subCurrent");
//   const subResistance = document.getElementById("subResistance");

//   // Show/hide subheader based on selection (NO UNITS removed already in your code)
//   subVoltage.style.display = selected.voltage ? "inline-flex" : "none";
//   subCurrent.style.display = selected.current ? "inline-flex" : "none";
//   subResistance.style.display = selected.resistance ? "inline-flex" : "none";

//   // Measurement Cards on page
//   document.getElementById("voltageCard").style.display = selected.voltage ? "flex" : "none";
//   document.getElementById("currentCard").style.display = selected.current ? "flex" : "none";
//   document.getElementById("resistanceCard").style.display = selected.resistance ? "flex" : "none";
// }

function applySelectedParameters() {
  const selected = JSON.parse(localStorage.getItem("selectedParams")) || {
    // voltage: true,
    // current: true,
    // resistance: true
  };

  const voltageCard = document.getElementById("voltageCard");
  const currentCard = document.getElementById("currentCard");
  const resistanceCard = document.getElementById("resistanceCard");

  if (voltageCard) voltageCard.style.display = selected.voltage ? "flex" : "none";
  if (currentCard) currentCard.style.display = selected.current ? "flex" : "none";
  if (resistanceCard) resistanceCard.style.display = selected.resistance ? "flex" : "none";

  const subVoltage = document.getElementById("subVoltage");
  const subCurrent = document.getElementById("subCurrent");
  const subResistance = document.getElementById("subResistance");

  if (subVoltage) subVoltage.style.display = selected.voltage ? "inline-block" : "none";
  if (subCurrent) subCurrent.style.display = selected.current ? "inline-block" : "none";
  if (subResistance) subResistance.style.display = selected.resistance ? "inline-block" : "none";
}
