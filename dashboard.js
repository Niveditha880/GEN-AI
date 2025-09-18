// Redirect to login if not logged in
if (!sessionStorage.getItem('loggedIn')) {
  window.location.href = "login.html";
}

const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const chooseFileBtn = document.getElementById('choose-file');

const chooseVideoBtn = document.getElementById('choose-video');
const videoInput = document.getElementById('video-input');
const videoPreview = document.getElementById('video-preview');

const activityList = document.getElementById('activity-list');

const modeToggle = document.getElementById('modeToggle');

// Dark/light mode toggle event
modeToggle.addEventListener('change', () => {
  if (modeToggle.checked) {
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }
});

// Image upload handlers
chooseFileBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) handleImage(e.target.files[0]);
});

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.style.backgroundColor = '#4527a0';
});

dropZone.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dropZone.style.backgroundColor = '';
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.style.backgroundColor = '';
  if (e.dataTransfer.files.length > 0) {
    handleImage(e.dataTransfer.files[0]);
  }
});

function handleImage(file) {
  if (!file.type.startsWith('image/')) {
    alert('Please upload a valid image file.');
    return;
  }
  logActivity(`Image uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
  simulateDetection(file);
}

// Video upload handlers
chooseVideoBtn.addEventListener('click', () => videoInput.click());

videoInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) handleVideo(e.target.files[0]);
});

function handleVideo(file) {
  if (!file.type.startsWith('video/')) {
    alert('Please upload a valid video file.');
    return;
  }
  logActivity(`Video uploaded: ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`);
  // Show video preview
  const url = URL.createObjectURL(file);
  videoPreview.style.display = 'block';
  videoPreview.src = url;
  simulateVideoDetection(file);
}

// Activity logging
function logActivity(text) {
  const li = document.createElement('li');
  li.textContent = `${new Date().toLocaleString()}: ${text}`;
  activityList.prepend(li);
  // Limit history items
  if (activityList.children.length > 20) {
    activityList.removeChild(activityList.lastChild);
  }
}

// Dummy detection function for image
function simulateDetection(file) {
  const classifications = ['Human', 'AI Generated', 'Morphed Image'];
  const randIndex = Math.floor(Math.random() * classifications.length);
  const classification = classifications[randIndex];
  const confidence = (Math.random() * 60 + 40).toFixed(1) + '%';

  alert(`Image detected as: ${classification} with confidence: ${confidence}`);
}

// Dummy detection for video
function simulateVideoDetection(file) {
  alert('Video detection is being processed (simulated).');
}
