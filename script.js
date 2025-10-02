// Station Management Dashboard JavaScript

// Mock data for 27 stations
const stationsData = [
  {
    id: "ST001",
    name: "Station Alpha-1",
    status: "healthy",
    staffed: true,
    printerHealth: 95,
    packagesProcessed: 1247,
    lastUpdate: "2 min ago",
  },
  {
    id: "ST002",
    name: "Station Beta-2",
    status: "warning",
    staffed: true,
    printerHealth: 78,
    packagesProcessed: 892,
    lastUpdate: "5 min ago",
  },
  {
    id: "ST003",
    name: "Station Gamma-3",
    status: "healthy",
    staffed: false,
    printerHealth: 88,
    packagesProcessed: 1156,
    lastUpdate: "1 min ago",
  },
  {
    id: "ST004",
    name: "Station Delta-4",
    status: "critical",
    staffed: true,
    printerHealth: 34,
    packagesProcessed: 234,
    lastUpdate: "12 min ago",
  },
  {
    id: "ST005",
    name: "Station Echo-5",
    status: "healthy",
    staffed: true,
    printerHealth: 92,
    packagesProcessed: 1389,
    lastUpdate: "3 min ago",
  },
  {
    id: "ST006",
    name: "Station Foxtrot-6",
    status: "healthy",
    staffed: true,
    printerHealth: 96,
    packagesProcessed: 1502,
    lastUpdate: "1 min ago",
  },
  {
    id: "ST007",
    name: "Station Golf-7",
    status: "warning",
    staffed: false,
    printerHealth: 67,
    packagesProcessed: 445,
    lastUpdate: "8 min ago",
  },
  {
    id: "ST008",
    name: "Station Hotel-8",
    status: "healthy",
    staffed: true,
    printerHealth: 89,
    packagesProcessed: 1298,
    lastUpdate: "4 min ago",
  },
  {
    id: "ST009",
    name: "Station India-9",
    status: "inactive",
    staffed: false,
    printerHealth: 12,
    packagesProcessed: 0,
    lastUpdate: "45 min ago",
  },
  {
    id: "ST010",
    name: "Station Juliet-10",
    status: "healthy",
    staffed: true,
    printerHealth: 94,
    packagesProcessed: 1445,
    lastUpdate: "2 min ago",
  },
  {
    id: "ST011",
    name: "Station Kilo-11",
    status: "warning",
    staffed: true,
    printerHealth: 72,
    packagesProcessed: 678,
    lastUpdate: "7 min ago",
  },
  {
    id: "ST012",
    name: "Station Lima-12",
    status: "healthy",
    staffed: true,
    printerHealth: 91,
    packagesProcessed: 1334,
    lastUpdate: "3 min ago",
  },
  {
    id: "ST013",
    name: "Station Mike-13",
    status: "healthy",
    staffed: false,
    printerHealth: 85,
    packagesProcessed: 989,
    lastUpdate: "6 min ago",
  },
  {
    id: "ST014",
    name: "Station November-14",
    status: "critical",
    staffed: false,
    printerHealth: 28,
    packagesProcessed: 156,
    lastUpdate: "18 min ago",
  },
  {
    id: "ST015",
    name: "Station Oscar-15",
    status: "healthy",
    staffed: true,
    printerHealth: 97,
    packagesProcessed: 1567,
    lastUpdate: "1 min ago",
  },
  {
    id: "ST016",
    name: "Station Papa-16",
    status: "warning",
    staffed: true,
    printerHealth: 74,
    packagesProcessed: 823,
    lastUpdate: "9 min ago",
  },
  {
    id: "ST017",
    name: "Station Quebec-17",
    status: "healthy",
    staffed: true,
    printerHealth: 93,
    packagesProcessed: 1456,
    lastUpdate: "2 min ago",
  },
  {
    id: "ST018",
    name: "Station Romeo-18",
    status: "healthy",
    staffed: true,
    printerHealth: 90,
    packagesProcessed: 1278,
    lastUpdate: "4 min ago",
  },
  {
    id: "ST019",
    name: "Station Sierra-19",
    status: "warning",
    staffed: false,
    printerHealth: 69,
    packagesProcessed: 534,
    lastUpdate: "11 min ago",
  },
  {
    id: "ST020",
    name: "Station Tango-20",
    status: "healthy",
    staffed: true,
    printerHealth: 88,
    packagesProcessed: 1123,
    lastUpdate: "5 min ago",
  },
  {
    id: "ST021",
    name: "Station Uniform-21",
    status: "healthy",
    staffed: true,
    printerHealth: 95,
    packagesProcessed: 1389,
    lastUpdate: "3 min ago",
  },
  {
    id: "ST022",
    name: "Station Victor-22",
    status: "inactive",
    staffed: false,
    printerHealth: 8,
    packagesProcessed: 0,
    lastUpdate: "67 min ago",
  },
  {
    id: "ST023",
    name: "Station Whiskey-23",
    status: "healthy",
    staffed: true,
    printerHealth: 92,
    packagesProcessed: 1445,
    lastUpdate: "2 min ago",
  },
  {
    id: "ST024",
    name: "Station X-ray-24",
    status: "warning",
    staffed: true,
    printerHealth: 76,
    packagesProcessed: 756,
    lastUpdate: "6 min ago",
  },
  {
    id: "ST025",
    name: "Station Yankee-25",
    status: "healthy",
    staffed: true,
    printerHealth: 94,
    packagesProcessed: 1523,
    lastUpdate: "1 min ago",
  },
  {
    id: "ST026",
    name: "Station Zulu-26",
    status: "healthy",
    staffed: false,
    printerHealth: 87,
    packagesProcessed: 1045,
    lastUpdate: "7 min ago",
  },
  {
    id: "ST027",
    name: "Station Control-27",
    status: "critical",
    staffed: true,
    printerHealth: 42,
    packagesProcessed: 289,
    lastUpdate: "15 min ago",
  },
];

// Mock alerts data
const alertsData = [
  {
    id: 1,
    type: "critical",
    title: "Printer Jam at Station Delta-4",
    time: "2 min ago",
    station: "ST004",
  },
  {
    id: 2,
    type: "warning",
    title: "Low Toner at Station Beta-2",
    time: "5 min ago",
    station: "ST002",
  },
  {
    id: 3,
    type: "critical",
    title: "Station November-14 Offline",
    time: "18 min ago",
    station: "ST014",
  },
  {
    id: 4,
    type: "info",
    title: "Maintenance Scheduled for Station Golf-7",
    time: "1 hour ago",
    station: "ST007",
  },
  {
    id: 5,
    type: "warning",
    title: "High Queue at Station Papa-16",
    time: "9 min ago",
    station: "ST016",
  },
];

// Mock AI recommendations
const recommendationsData = [
  {
    id: 1,
    title: "Reallocate staff from Station Echo-5 to Station Gamma-3",
    confidence: "94%",
    reasoning: "Based on current workload and efficiency metrics",
  },
  {
    id: 2,
    title: "Schedule preventive maintenance for Station X-ray-24",
    confidence: "87%",
    reasoning: "Printer health declining trend detected",
  },
  {
    id: 3,
    title: "Increase label stock at Station Oscar-15",
    confidence: "91%",
    reasoning: "High processing rate may cause shortage by EOD",
  },
  {
    id: 4,
    title: "Consider backup printer for Station Control-27",
    confidence: "89%",
    reasoning: "Critical operations require redundancy",
  },
];

// Current filters
let currentFilters = {
  station: "all",
  staff: "all",
  printer: "all",
};

// DOM Elements
const stationsGrid = document.getElementById("stationsGrid");
const alertsList = document.getElementById("alertsList");
const recommendationsList = document.getElementById("recommendationsList");
const stationModal = document.getElementById("stationModal");
const modalStationName = document.getElementById("modalStationName");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

// Filter elements
const stationFilter = document.getElementById("stationFilter");
const staffFilter = document.getElementById("staffFilter");
const printerFilter = document.getElementById("printerFilter");

// Initialize dashboard
document.addEventListener("DOMContentLoaded", function () {
  renderStations();
  renderAlerts();
  renderRecommendations();
  setupEventListeners();
  startRealTimeUpdates();
});

// Setup event listeners
function setupEventListeners() {
  // Filter change listeners
  stationFilter.addEventListener("change", handleFilterChange);
  staffFilter.addEventListener("change", handleFilterChange);
  printerFilter.addEventListener("change", handleFilterChange);

  // Modal listeners
  closeModal.addEventListener("click", closeStationModal);
  window.addEventListener("click", function (event) {
    if (event.target === stationModal) {
      closeStationModal();
    }
  });

  // Quick action buttons
  document
    .querySelector(".action-btn.primary")
    .addEventListener("click", refreshDashboard);
  document
    .querySelector(".action-btn.secondary")
    .addEventListener("click", exportData);
}

// Handle filter changes
function handleFilterChange() {
  currentFilters.station = stationFilter.value;
  currentFilters.staff = staffFilter.value;
  currentFilters.printer = printerFilter.value;

  renderStations();
}

// Filter stations based on current filters
function filterStations() {
  return stationsData.filter((station) => {
    // Station status filter
    if (currentFilters.station !== "all") {
      if (currentFilters.station === "active" && station.status !== "healthy")
        return false;
      if (currentFilters.station === "issues" && station.status === "healthy")
        return false;
      if (
        currentFilters.station === "inactive" &&
        station.status !== "inactive"
      )
        return false;
    }

    // Staff filter
    if (currentFilters.staff !== "all") {
      if (currentFilters.staff === "staffed" && !station.staffed) return false;
      if (currentFilters.staff === "unstaffed" && station.staffed) return false;
    }

    // Printer downtime filter
    if (currentFilters.printer !== "all") {
      if (currentFilters.printer === "healthy" && station.printerHealth < 80)
        return false;
      if (
        currentFilters.printer === "warning" &&
        (station.printerHealth < 60 || station.printerHealth >= 80)
      )
        return false;
      if (currentFilters.printer === "critical" && station.printerHealth >= 60)
        return false;
    }

    return true;
  });
}

// Render stations grid
function renderStations() {
  const filteredStations = filterStations();

  stationsGrid.innerHTML = filteredStations
    .map((station) => {
      const healthClass = getHealthClass(station.printerHealth);
      const statusClass = `status-${station.status}`;

      return `
            <div class="station-card fade-in" onclick="openStationDetail('${
              station.id
            }')">
                <div class="station-header">
                    <div class="station-name">${station.name}</div>
                    <div class="station-status ${statusClass}">
                        ${station.status.toUpperCase()}
                    </div>
                </div>
                <div class="station-body">
                    <div class="station-metrics">
                        <div class="metric">
                            <span class="metric-value">${
                              station.packagesProcessed
                            }</span>
                            <span class="metric-label">Packages</span>
                        </div>
                        <div class="metric">
                            <span class="metric-value">${
                              station.staffed ? "Yes" : "No"
                            }</span>
                            <span class="metric-label">PSA Utilized</span>
                        </div>
                    </div>
                    <div class="printer-health">
                        <div class="health-label">Printer Downtime: ${
                          station.printerHealth
                        }%</div>
                        <div class="health-bar">
                            <div class="health-fill ${healthClass}" style="width: ${
        station.printerHealth
      }%"></div>
                        </div>
                    </div>
                    <div style="margin-top: 1rem; font-size: 0.8rem; color: #666;">
                        Last update: ${station.lastUpdate}
                    </div>
                </div>
            </div>
        `;
    })
    .join("");

  // Update stats
  updateStats(filteredStations);
}

// Get health class based on percentage
function getHealthClass(health) {
  if (health >= 90) return "health-excellent";
  if (health >= 75) return "health-good";
  if (health >= 50) return "health-warning";
  return "health-critical";
}

// Update dashboard stats
function updateStats(stations) {
  const activeStations = stations.filter((s) => s.status === "healthy").length;
  const itTicketStations = stations.filter(
    (s) => s.status !== "healthy"
  ).length;
  const staffedStations = stations.filter((s) => s.staffed).length;
  const avgPrinterHealth = stations.length
    ? Math.round(
        stations.reduce((sum, s) => sum + s.printerHealth, 0) / stations.length
      )
    : 0;

  // Update stat cards
  const statCards = document.querySelectorAll(".stat-card");
  if (statCards.length >= 4) {
    statCards[0].querySelector(".stat-number").textContent = activeStations;
    statCards[1].querySelector(".stat-number").textContent = itTicketStations;
    statCards[2].querySelector(".stat-number").textContent = `${Math.round(
      (staffedStations / stations.length) * 100
    )}%`;
    statCards[3].querySelector(
      ".stat-number"
    ).textContent = `${avgPrinterHealth}%`;
  }
}

// Render alerts
function renderAlerts() {
  alertsList.innerHTML = alertsData
    .map(
      (alert) => `
        <div class="alert-item alert-${alert.type}">
            <div class="alert-title">${alert.title}</div>
            <div class="alert-time">${alert.time}</div>
        </div>
    `
    )
    .join("");
}

// Render AI recommendations
function renderRecommendations() {
  recommendationsList.innerHTML = recommendationsData
    .map(
      (rec) => `
        <div class="recommendation-item">
            <div class="recommendation-title">${rec.title}</div>
            <div class="recommendation-confidence">Confidence: ${rec.confidence} - ${rec.reasoning}</div>
        </div>
    `
    )
    .join("");
}

// Open station detail modal
function openStationDetail(stationId) {
  const station = stationsData.find((s) => s.id === stationId);
  if (!station) return;

  modalStationName.textContent = `${station.name} (${station.id})`;

  const healthClass = getHealthClass(station.printerHealth);
  const relatedAlerts = alertsData.filter(
    (alert) => alert.station === stationId
  );

  modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
            <div>
                <h4 style="margin-bottom: 1rem; color: #2c3e50;">Station Metrics</h4>
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                    <div style="margin-bottom: 0.5rem;"><strong>Status:</strong> <span class="station-status status-${
                      station.status
                    }">${station.status.toUpperCase()}</span></div>
                    <div style="margin-bottom: 0.5rem;"><strong>PSA Utilized:</strong> ${
                      station.staffed ? "✅ Yes" : "❌ No"
                    }</div>
                    <div style="margin-bottom: 0.5rem;"><strong>Packages Processed:</strong> ${
                      station.packagesProcessed
                    }</div>
                    <div><strong>Last Update:</strong> ${
                      station.lastUpdate
                    }</div>
                </div>
            </div>
            <div>
                <h4 style="margin-bottom: 1rem; color: #2c3e50;">Printer Downtime</h4>
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                    <div style="font-size: 2rem; font-weight: bold; color: #2c3e50; margin-bottom: 0.5rem;">${
                      station.printerHealth
                    }%</div>
                    <div class="health-bar" style="margin-bottom: 1rem;">
                        <div class="health-fill ${healthClass}" style="width: ${
    station.printerHealth
  }%"></div>
                    </div>
                    <div style="font-size: 0.9rem; color: #666;">
                        ${
                          station.printerHealth >= 90
                            ? "Healthy condition"
                            : station.printerHealth >= 75
                            ? "Good condition"
                            : station.printerHealth >= 50
                            ? "Needs attention"
                            : "Critical - Immediate action required"
                        }
                    </div>
                </div>
            </div>
        </div>
        
        ${
          relatedAlerts.length > 0
            ? `
            <div>
                <h4 style="margin-bottom: 1rem; color: #2c3e50;">Active Alerts</h4>
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                    ${relatedAlerts
                      .map(
                        (alert) => `
                        <div class="alert-item alert-${alert.type}" style="padding: 0.5rem 0; border-bottom: 1px solid #ddd;">
                            <div class="alert-title">${alert.title}</div>
                            <div class="alert-time">${alert.time}</div>
                        </div>
                    `
                      )
                      .join("")}
                </div>
            </div>
        `
            : '<div style="text-align: center; color: #27ae60; padding: 1rem;"><i class="fas fa-check-circle"></i> No active alerts for this station</div>'
        }
        
        <div style="margin-top: 2rem; text-align: center;">
            <button onclick="performStationAction('${stationId}', 'restart')" style="margin: 0 0.5rem; padding: 0.5rem 1rem; background: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">Restart Printer</button>
            <button onclick="performStationAction('${stationId}', 'maintenance')" style="margin: 0 0.5rem; padding: 0.5rem 1rem; background: #f39c12; color: white; border: none; border-radius: 4px; cursor: pointer;">Schedule Maintenance</button>
            <button onclick="performStationAction('${stationId}', 'staff')" style="margin: 0 0.5rem; padding: 0.5rem 1rem; background: #27ae60; color: white; border: none; border-radius: 4px; cursor: pointer;">Request Staff</button>
        </div>
    `;

  stationModal.style.display = "block";
}

// Close station modal
function closeStationModal() {
  stationModal.style.display = "none";
}

// Perform station action (placeholder)
function performStationAction(stationId, action) {
  const actionMessages = {
    restart: "Printer restart initiated",
    maintenance: "Maintenance request submitted",
    staff: "Staff assignment request sent",
  };

  alert(`${actionMessages[action]} for station ${stationId}`);
  closeStationModal();
}

// Refresh dashboard
function refreshDashboard() {
  const refreshBtn = document.querySelector(".action-btn.primary");
  const originalText = refreshBtn.innerHTML;

  refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
  refreshBtn.disabled = true;

  // Simulate refresh delay
  setTimeout(() => {
    // Update some random data to simulate real-time changes
    updateRandomStationData();
    renderStations();
    renderAlerts();

    refreshBtn.innerHTML = originalText;
    refreshBtn.disabled = false;
  }, 1500);
}

// Export data (placeholder)
function exportData() {
  const filteredStations = filterStations();
  const csvData = [
    [
      "Station ID",
      "Name",
      "Status",
      "PSA Utilized",
      "Printer Downtime",
      "Packages Processed",
      "Last Update",
    ],
    ...filteredStations.map((station) => [
      station.id,
      station.name,
      station.status,
      station.staffed ? "Yes" : "No",
      station.printerHealth + "%",
      station.packagesProcessed,
      station.lastUpdate,
    ]),
  ];

  const csvContent = csvData.map((row) => row.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "amazon_station_data.csv";
  a.click();
  window.URL.revokeObjectURL(url);
}

// Update random station data to simulate real-time changes
function updateRandomStationData() {
  stationsData.forEach((station) => {
    // Small random changes to simulate real-time updates
    if (Math.random() < 0.3) {
      // 30% chance to update
      station.packagesProcessed += Math.floor(Math.random() * 10);
      station.printerHealth += Math.floor(Math.random() * 6) - 3; // -3 to +3
      station.printerHealth = Math.max(0, Math.min(100, station.printerHealth));

      // Update status based on printer downtime
      if (station.printerHealth < 30) {
        station.status = "critical";
      } else if (station.printerHealth < 70) {
        station.status = "warning";
      } else if (station.printerHealth > 0) {
        station.status = "healthy";
      } else {
        station.status = "inactive";
      }
    }
  });
}

// Start real-time updates
function startRealTimeUpdates() {
  setInterval(() => {
    updateRandomStationData();
    renderStations();

    // Update timestamps
    const now = new Date();
    stationsData.forEach((station) => {
      if (Math.random() < 0.1) {
        // 10% chance to update timestamp
        station.lastUpdate = Math.floor(Math.random() * 10) + 1 + " min ago";
      }
    });
  }, 30000); // Update every 30 seconds
}

// Mobile menu toggle (for responsive design)
function toggleMobileMenu() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.classList.toggle("mobile-active");
}

// Add mobile menu button for smaller screens
if (window.innerWidth <= 768) {
  const mobileMenuBtn = document.createElement("button");
  mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  mobileMenuBtn.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        z-index: 1001;
        background: #ff9900;
        color: white;
        border: none;
        padding: 10px;
        border-radius: 5px;
        cursor: pointer;
    `;
  mobileMenuBtn.onclick = toggleMobileMenu;
  document.body.appendChild(mobileMenuBtn);
}
