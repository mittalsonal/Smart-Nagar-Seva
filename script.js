const sampleComplaints = [
  {
    id: "SNC-2026-1001",
    category: "Pothole",
    location: "Ward 4, Main Market Road",
    status: "Submitted",
    priority: "Important",
    ward: "Ward 4",
    mobile: "9876543210",
    dateSubmitted: "2026-07-12",
    department: "Roads Department",
    expectedResolution: "2026-08-03",
    description: "Large pothole near the vegetable market causing traffic slowdown.",
    timelineStage: 1
  },
  {
    id: "SNC-2026-1002",
    category: "Garbage Collection",
    location: "Ward 8, Shanti Nagar",
    status: "Under Review",
    priority: "Normal",
    ward: "Ward 8",
    mobile: "9988776655",
    dateSubmitted: "2026-07-15",
    department: "Sanitation Wing",
    expectedResolution: "2026-08-02",
    description: "Overflowing community waste point beside the local temple.",
    timelineStage: 2
  },
  {
    id: "SNC-2026-1003",
    category: "Water Leakage",
    location: "Ward 12, Station Road",
    status: "In Progress",
    priority: "Urgent",
    ward: "Ward 12",
    mobile: "9012345678",
    dateSubmitted: "2026-07-11",
    department: "Jal Seva Division",
    expectedResolution: "2026-07-31",
    description: "Continuous pipeline leakage near the station road divider.",
    timelineStage: 4
  },
  {
    id: "SNC-2026-1004",
    category: "Damaged Streetlight",
    location: "Ward 6, Government School Road",
    status: "Resolved",
    priority: "Important",
    ward: "Ward 6",
    mobile: "9123456780",
    dateSubmitted: "2026-07-06",
    department: "Electrical Cell",
    expectedResolution: "2026-07-10",
    description: "Streetlight pole not functioning outside Government School gate.",
    timelineStage: 5
  },
  {
    id: "SNC-2026-1005",
    category: "Drainage",
    location: "Ward 15, Nehru Colony",
    status: "In Progress",
    priority: "Urgent",
    ward: "Ward 15",
    mobile: "9090909090",
    dateSubmitted: "2026-07-10",
    department: "Drainage and Sewage Department",
    expectedResolution: "2026-08-01",
    description: "Blocked drainage line causing overflow during evening hours.",
    timelineStage: 4
  },
  {
    id: "SNC-2026-1006",
    category: "Park Maintenance",
    location: "Ward 3, City Park",
    status: "Resolved",
    priority: "Normal",
    ward: "Ward 3",
    mobile: "9345678120",
    dateSubmitted: "2026-07-03",
    department: "Parks Department",
    expectedResolution: "2026-07-09",
    description: "Broken benches and overgrown grass in the children’s park.",
    timelineStage: 5
  },
  {
    id: "SNC-2026-1007",
    category: "Traffic Signal",
    location: "Ward 10, Railway Crossing",
    status: "Under Review",
    priority: "Important",
    ward: "Ward 10",
    mobile: "9765432109",
    dateSubmitted: "2026-07-16",
    department: "Traffic Management Cell",
    expectedResolution: "2026-08-04",
    description: "Signal cycle malfunctioning at the railway crossing junction.",
    timelineStage: 2
  },
  {
    id: "SNC-2026-1008",
    category: "Illegal Waste Dumping",
    location: "Ward 14, Industrial Area",
    status: "Submitted",
    priority: "Urgent",
    ward: "Ward 14",
    mobile: "9234567810",
    dateSubmitted: "2026-07-18",
    department: "Environmental Response Unit",
    expectedResolution: "2026-08-05",
    description: "Construction waste being dumped near the industrial drainage edge.",
    timelineStage: 1
  }
];

const mapMarkers = [
  { issue: "Water Leakage", ward: "Ward 12", status: "Urgent", id: "SNC-2026-1003" },
  { issue: "Garbage Collection", ward: "Ward 8", status: "In Progress", id: "SNC-2026-1002" },
  { issue: "Streetlight Repair", ward: "Ward 6", status: "Resolved", id: "SNC-2026-1004" },
  { issue: "Pothole", ward: "Ward 4", status: "New Complaint", id: "SNC-2026-1001" }
];

const chartData = [
  { label: "Roads", value: 85 },
  { label: "Garbage", value: 68 },
  { label: "Water", value: 51 },
  { label: "Streetlights", value: 45 },
  { label: "Drainage", value: 39 },
  { label: "Public Safety", value: 22 }
];

const reportForm = document.getElementById("complaint-form");
const contactForm = document.getElementById("contact-form");
const trackForm = document.getElementById("track-form");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const siteHeader = document.querySelector(".site-header");
const uploadBox = document.getElementById("upload-box");
const uploadTrigger = document.getElementById("upload-trigger");
const photoInput = document.getElementById("photo");
const previewWrapper = document.getElementById("upload-preview");
const previewImage = document.getElementById("preview-image");
const fileName = document.getElementById("file-name");
const removeImageButton = document.getElementById("remove-image");
const photoError = document.getElementById("photo-error");
const getLocationButton = document.getElementById("get-location");
const coordinatesInput = document.getElementById("coordinates");
const modal = document.getElementById("success-modal");
const modalOverlay = document.getElementById("modal-overlay");
const successMessage = document.getElementById("success-message");
const modalClose = document.getElementById("modal-close");
const submitAnotherButton = document.getElementById("submit-another");
const trackFromModal = document.getElementById("track-from-modal");
const trackComplaintIdInput = document.getElementById("trackComplaintId");
const trackingResult = document.getElementById("tracking-result");
const recentSubmissionsList = document.getElementById("recent-submissions-list");
const recentComplaintsTable = document.getElementById("recent-complaints-table");
const barChart = document.getElementById("bar-chart");
const markerButtons = document.querySelectorAll(".city-marker");
const markerPopup = document.getElementById("marker-popup");
const faqButtons = document.querySelectorAll(".faq-question");
const statValues = document.querySelectorAll(".stat-card__value");
const contactSuccess = document.getElementById("contact-success");

let selectedPhoto = null;
let activeComplaintId = "";

function getStoredComplaints() {
  return JSON.parse(localStorage.getItem("smartNagarComplaints") || "[]");
}

function saveStoredComplaints(complaints) {
  localStorage.setItem("smartNagarComplaints", JSON.stringify(complaints));
}

function closeMobileMenu() {
  navPanel.classList.remove("is-open");
  siteHeader.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
}

function openMobileMenu() {
  navPanel.classList.add("is-open");
  siteHeader.classList.add("menu-open");
  navToggle.setAttribute("aria-expanded", "true");
}

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });
}

document.querySelectorAll('.nav-links a, .nav-actions a').forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

function setError(element, message) {
  const field = element.closest(".field");
  if (field) {
    field.classList.add("is-error");
    field.querySelector(".error-message").textContent = message;
  }
}

function clearError(element) {
  const field = element.closest(".field");
  if (field) {
    field.classList.remove("is-error");
    field.querySelector(".error-message").textContent = "";
  }
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function normalizeComplaint(complaint) {
  return {
    ...complaint,
    source: complaint.source || "sample"
  };
}

function getAllComplaints() {
  return [
    ...sampleComplaints.map(normalizeComplaint),
    ...getStoredComplaints().map(normalizeComplaint)
  ];
}

function generateComplaintId() {
  return `SNC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
}

function showModal(message, complaintId) {
  activeComplaintId = complaintId;
  successMessage.textContent = `${message} Your Complaint ID is ${complaintId}. Please save this number to track your complaint.`;
  modal.hidden = false;
  modalOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  modalOverlay.hidden = true;
  document.body.style.overflow = "";
}

function renderRecentSubmissions() {
  const stored = getStoredComplaints().slice().reverse();

  if (!stored.length) {
    recentSubmissionsList.innerHTML = '<p class="empty-state">No recent submissions yet. Your submitted complaints will appear here.</p>';
    return;
  }

  recentSubmissionsList.innerHTML = stored.slice(0, 4).map((complaint) => `
    <article class="recent-item">
      <strong>${complaint.id}</strong>
      <p>${complaint.category}</p>
      <p>${complaint.ward} • <span class="status status--progress">${complaint.status}</span></p>
    </article>
  `).join("");
}

function getBadgeClass(status) {
  const statusMap = {
    Submitted: "badge--submitted",
    "Under Review": "badge--review",
    "In Progress": "badge--progress",
    Resolved: "badge--resolved",
    Rejected: "badge--rejected"
  };
  return statusMap[status] || "badge--submitted";
}

function renderRecentComplaintsTable() {
  const rows = getAllComplaints().slice(0, 8).map((complaint) => `
    <tr>
      <td>${complaint.id}</td>
      <td>${complaint.category}</td>
      <td>${complaint.ward}</td>
      <td>${formatDate(complaint.dateSubmitted)}</td>
      <td>${complaint.priority}</td>
      <td><span class="badge ${getBadgeClass(complaint.status)}">${complaint.status}</span></td>
      <td><button class="button button--secondary table-view-button" type="button" data-id="${complaint.id}">View</button></td>
    </tr>
  `).join("");

  recentComplaintsTable.innerHTML = rows;

  document.querySelectorAll(".table-view-button").forEach((button) => {
    button.addEventListener("click", () => {
      trackComplaintIdInput.value = button.dataset.id || "";
      document.getElementById("track").scrollIntoView({ behavior: "smooth" });
      renderTrackingResult(button.dataset.id || "", "");
    });
  });
}

function renderChart() {
  const maxValue = Math.max(...chartData.map((item) => item.value));
  barChart.innerHTML = chartData.map((item) => `
    <div class="bar">
      <strong>${item.label}</strong>
      <div class="bar-track">
        <div class="bar-fill" style="width: ${(item.value / maxValue) * 100}%"></div>
      </div>
      <span>${item.value}</span>
    </div>
  `).join("");
}

function timelineMarkup(currentStage) {
  const steps = [
    "Complaint Submitted",
    "Verified by Municipal Team",
    "Assigned to Department",
    "Work in Progress",
    "Issue Resolved"
  ];

  return steps.map((step, index) => {
    const stageNumber = index + 1;
    const className = currentStage > stageNumber
      ? "timeline-step is-complete"
      : currentStage === stageNumber
        ? "timeline-step is-current"
        : "timeline-step";
    return `<div class="${className}">${step}</div>`;
  }).join("");
}

function renderTrackingResult(complaintId, mobileNumber) {
  const complaint = getAllComplaints().find((item) => {
    const idMatches = item.id.toLowerCase() === complaintId.toLowerCase();
    const mobileMatches = !mobileNumber || !item.mobile || item.mobile === mobileNumber;
    return idMatches && mobileMatches;
  });

  if (!complaint) {
    trackingResult.innerHTML = '<p class="empty-state">No complaint found. Please check the complaint ID and try again.</p>';
    return;
  }

  const stage = complaint.status === "Resolved"
    ? 5
    : complaint.status === "In Progress"
      ? 4
      : complaint.status === "Under Review"
        ? 2
        : 1;

  trackingResult.innerHTML = `
    <div class="tracking-card">
      <div class="tracking-meta">
        <div class="meta-box"><span>Complaint ID</span><strong>${complaint.id}</strong></div>
        <div class="meta-box"><span>Current Status</span><strong><span class="badge ${getBadgeClass(complaint.status)}">${complaint.status}</span></strong></div>
        <div class="meta-box"><span>Issue Category</span><strong>${complaint.category}</strong></div>
        <div class="meta-box"><span>Ward</span><strong>${complaint.ward}</strong></div>
        <div class="meta-box"><span>Date Submitted</span><strong>${formatDate(complaint.dateSubmitted)}</strong></div>
        <div class="meta-box"><span>Assigned Department</span><strong>${complaint.department}</strong></div>
        <div class="meta-box"><span>Expected Resolution</span><strong>${formatDate(complaint.expectedResolution)}</strong></div>
        <div class="meta-box"><span>Location</span><strong>${complaint.location}</strong></div>
      </div>
      <div class="meta-box">
        <span>Complaint Description</span>
        <strong>${complaint.description}</strong>
      </div>
      <div class="uploaded-placeholder">
        Uploaded image placeholder for <strong>${complaint.id}</strong>
      </div>
      <div class="timeline">${timelineMarkup(stage)}</div>
    </div>
  `;
}

function resetUploadState() {
  selectedPhoto = null;
  photoInput.value = "";
  previewWrapper.hidden = true;
  previewImage.removeAttribute("src");
  fileName.textContent = "";
  photoError.textContent = "";
}

function handleSelectedFile(file) {
  if (!file) {
    return;
  }

  const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  if (!allowedTypes.includes(file.type)) {
    photoError.textContent = "Please upload a JPG, JPEG or PNG image.";
    return;
  }

  selectedPhoto = file;
  photoError.textContent = "";
  fileName.textContent = file.name;

  const reader = new FileReader();
  reader.onload = (event) => {
    previewImage.src = event.target?.result || "";
    previewWrapper.hidden = false;
  };
  reader.readAsDataURL(file);
}

uploadTrigger.addEventListener("click", () => photoInput.click());

photoInput.addEventListener("change", (event) => {
  handleSelectedFile(event.target.files?.[0]);
});

removeImageButton.addEventListener("click", resetUploadState);

["dragenter", "dragover"].forEach((eventName) => {
  uploadBox.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadBox.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  uploadBox.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadBox.classList.remove("dragover");
  });
});

uploadBox.addEventListener("drop", (event) => {
  const file = event.dataTransfer?.files?.[0];
  handleSelectedFile(file);
});

getLocationButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    coordinatesInput.value = "Geolocation is not supported by this browser.";
    return;
  }

  coordinatesInput.value = "Fetching current location...";

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude.toFixed(5);
      const longitude = position.coords.longitude.toFixed(5);
      coordinatesInput.value = `${latitude}, ${longitude}`;
    },
    () => {
      coordinatesInput.value = "Location access denied. Please enter manually.";
    }
  );
});

function validateReportForm() {
  let isValid = true;
  const requiredFields = ["fullName", "mobile", "ward", "address", "category", "title", "description", "priority", "observationDate", "landmark"];

  requiredFields.forEach((fieldName) => {
    const field = reportForm.elements[fieldName];
    const value = field.value.trim();
    clearError(field);

    if (!value) {
      setError(field, "This field is required.");
      isValid = false;
    }
  });

  const mobileField = reportForm.elements.mobile;
  if (mobileField.value.trim() && !/^\d{10}$/.test(mobileField.value.trim())) {
    setError(mobileField, "Enter a valid 10-digit mobile number.");
    isValid = false;
  }

  const emailField = reportForm.elements.email;
  if (emailField.value.trim() && !validateEmail(emailField.value.trim())) {
    setError(emailField, "Enter a valid email address.");
    isValid = false;
  }

  const declaration = document.getElementById("declaration");
  const declarationError = document.getElementById("declaration-error");
  const declarationWrapper = declaration.closest(".checkbox");

  declarationError.textContent = "";
  declarationWrapper.classList.remove("is-error");
  if (!declaration.checked) {
    declarationError.textContent = "Please confirm the declaration before submitting.";
    declarationWrapper.classList.add("is-error");
    isValid = false;
  }

  if (!selectedPhoto) {
    photoError.textContent = "Please upload a clear photo of the issue.";
    isValid = false;
  } else {
    photoError.textContent = "";
  }

  return isValid;
}

reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateReportForm()) {
    return;
  }

  let complaintId = generateComplaintId();
  const existingIds = new Set(getAllComplaints().map((item) => item.id));
  while (existingIds.has(complaintId)) {
    complaintId = generateComplaintId();
  }

  const complaint = {
    id: complaintId,
    category: reportForm.elements.category.value,
    location: `${reportForm.elements.ward.value ? `Ward ${reportForm.elements.ward.value}` : "Ward"}, ${reportForm.elements.landmark.value}`,
    status: "Submitted",
    priority: reportForm.elements.priority.value,
    ward: `Ward ${reportForm.elements.ward.value}`,
    mobile: reportForm.elements.mobile.value.trim(),
    dateSubmitted: new Date().toISOString().slice(0, 10),
    department: "Citizen Response Desk",
    expectedResolution: "2026-08-06",
    description: reportForm.elements.description.value.trim(),
    title: reportForm.elements.title.value.trim(),
    photoName: selectedPhoto?.name || "",
    source: "user"
  };

  const stored = getStoredComplaints();
  stored.push(complaint);
  saveStoredComplaints(stored);

  renderRecentSubmissions();
  renderRecentComplaintsTable();
  showModal("Complaint submitted successfully!", complaintId);
  reportForm.reset();
  coordinatesInput.value = "";
  resetUploadState();

  document.querySelectorAll(".field").forEach((field) => {
    field.classList.remove("is-error");
    const error = field.querySelector(".error-message");
    if (error) {
      error.textContent = "";
    }
  });
});

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);
submitAnotherButton.addEventListener("click", () => {
  closeModal();
  document.getElementById("report").scrollIntoView({ behavior: "smooth" });
});

trackFromModal.addEventListener("click", () => {
  closeModal();
  trackComplaintIdInput.value = activeComplaintId;
  renderTrackingResult(activeComplaintId, "");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

trackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const complaintId = trackForm.elements.trackComplaintId.value.trim();
  const mobileNumber = trackForm.elements.trackMobile.value.trim();
  renderTrackingResult(complaintId, mobileNumber);
});

function validateContactForm() {
  let isValid = true;
  ["contactName", "contactEmail", "contactSubject", "contactMessage"].forEach((fieldName) => {
    const field = contactForm.elements[fieldName];
    clearError(field);
    if (!field.value.trim()) {
      setError(field, "This field is required.");
      isValid = false;
    }
  });

  const emailField = contactForm.elements.contactEmail;
  if (emailField.value.trim() && !validateEmail(emailField.value.trim())) {
    setError(emailField, "Enter a valid email address.");
    isValid = false;
  }

  return isValid;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactSuccess.hidden = true;

  if (!validateContactForm()) {
    return;
  }

  contactForm.reset();
  contactSuccess.hidden = false;
});

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.contains("is-open");
    item.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(!isOpen));
  });
});

markerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const marker = mapMarkers[Number(button.dataset.marker)];
    markerPopup.innerHTML = `
      <strong>${marker.issue}</strong>
      <p>${marker.ward}</p>
      <p>Status: ${marker.status}</p>
      <p>Complaint ID: ${marker.id}</p>
    `;
    markerPopup.hidden = false;
    markerPopup.style.top = `${button.offsetTop + 24}px`;
    markerPopup.style.left = `${button.offsetLeft - 60}px`;
  });
});

document.addEventListener("click", (event) => {
  const clickedMarker = event.target.closest(".city-marker");
  if (!clickedMarker && !event.target.closest("#marker-popup")) {
    markerPopup.hidden = true;
  }
});

const statsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    statValues.forEach((element) => {
      const target = Number(element.dataset.target);
      let current = 0;
      const increment = Math.max(1, Math.ceil(target / 60));
      const timer = window.setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target.toLocaleString("en-IN");
          clearInterval(timer);
          return;
        }
        element.textContent = current.toLocaleString("en-IN");
      }, 24);
    });

    observer.unobserve(entry.target);
  });
});

const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

renderRecentSubmissions();
renderRecentComplaintsTable();
renderChart();
