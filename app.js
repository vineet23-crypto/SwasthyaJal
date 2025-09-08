// SwasthyaJal - Water Health Monitor JavaScript

// Global variables
let map, currentLanguage = 'en', isOffline = false;
let symptomReports = [];
let healthAlerts = [];
let medicalHistory = [];

// LocationIQ API Configuration
const LOCATIONIQ_API_KEY = 'pk.e9facaf7f54797bf9d0cbd801a5bfbac';
const LOCATIONIQ_BASE_URL = 'https://us1.locationiq.com/v1';

// Translation data
const translations = {
    en: {
        tagline: "Water Health Monitor",
        dashboard: "Dashboard",
        report: "Report Symptoms",
        alerts: "Alerts",
        telemedicine: "Telemedicine",
        online: "Online",
        offline: "Offline",
        dashboard_title: "Health Dashboard",
        total_reports: "Total Reports",
        active_alerts: "Active Alerts",
        risk_areas: "Risk Areas",
        risk_map: "Risk Assessment Map",
        low_risk: "Low Risk",
        medium_risk: "Medium Risk",
        high_risk: "High Risk",
        recent_reports: "Recent Reports",
        report_symptoms: "Report Symptoms",
        report_description: "Help us track water-related health issues in your community",
        location: "Location",
        get_location: "Get Current Location",
        symptoms: "Symptoms (Select all that apply)",
        diarrhea: "Diarrhea",
        vomiting: "Vomiting",
        fever: "Fever",
        stomach_pain: "Stomach Pain",
        dehydration: "Dehydration",
        nausea: "Nausea",
        description: "Additional Description",
        water_source: "Water Source",
        select_source: "Select water source",
        well: "Well",
        river: "River",
        pond: "Pond",
        tube_well: "Tube Well",
        municipal: "Municipal Supply",
        other: "Other",
        voice_input: "Record Voice Message",
        submit_report: "Submit Report",
        emergency: "Emergency SOS",
        health_alerts: "Health Alerts",
        enable_notifications: "Enable Notifications",
        health_tips: "Health Tips",
        water_safety: "Water Safety",
        water_safety_tip: "Always boil water for at least 1 minute before drinking. Use water purification tablets if boiling is not possible.",
        hygiene: "Personal Hygiene",
        hygiene_tip: "Wash hands frequently with soap and clean water, especially before eating and after using the toilet.",
        symptoms_watch: "Watch for Symptoms",
        symptoms_watch_tip: "Monitor for diarrhea, vomiting, fever, and stomach pain. Seek medical help if symptoms persist or worsen.",
        telemedicine_title: "Telemedicine Support",
        telemedicine_description: "Connect with healthcare professionals for medical consultation",
        video_consultation: "Video Consultation",
        video_consultation_desc: "Connect with doctors via video call",
        start_video: "Start Video Call",
        chat_consultation: "Chat Consultation",
        chat_consultation_desc: "Text-based consultation with medical professionals",
        start_chat: "Start Chat",
        emergency_contact: "Emergency Contact",
        emergency_contact_desc: "Immediate assistance for medical emergencies",
        call_emergency: "Call Emergency",
        medical_history: "Medical History",
        offline_mode: "You are in offline mode. Data will sync when connection is restored."
    },
    as: {
        tagline: "পানীৰ স্বাস্থ্য নিৰীক্ষক",
        dashboard: "ড্যাশবৰ্ড",
        report: "লক্ষণ প্ৰতিবেদন",
        alerts: "সতৰ্কতা",
        telemedicine: "টেলিমেডিচিন",
        online: "অনলাইন",
        offline: "অফলাইন",
        dashboard_title: "স্বাস্থ্য ড্যাশবৰ্ড",
        total_reports: "মুঠ প্ৰতিবেদন",
        active_alerts: "সক্ৰিয় সতৰ্কতা",
        risk_areas: "বিপদজনক অঞ্চল",
        risk_map: "বিপদ মূল্যায়ন মানচিত্ৰ",
        low_risk: "কম বিপদ",
        medium_risk: "মধ্যম বিপদ",
        high_risk: "বেছি বিপদ",
        recent_reports: "শেহতীয়া প্ৰতিবেদন",
        report_symptoms: "লক্ষণ প্ৰতিবেদন কৰক",
        report_description: "আপোনাৰ সম্প্ৰদায়ত পানী সম্পৰ্কীয় স্বাস্থ্য সমস্যা ট্ৰেক কৰাত সহায় কৰক",
        location: "স্থান",
        get_location: "বৰ্তমান অৱস্থান পাওক",
        symptoms: "লক্ষণসমূহ (প্ৰযোজ্য সকলো নিৰ্বাচন কৰক)",
        diarrhea: "ডায়েৰিয়া",
        vomiting: "বমি",
        fever: "জ্বৰ",
        stomach_pain: "পেটৰ বিষ",
        dehydration: "পানীশূন্যতা",
        nausea: "বমি ভাব",
        water_source: "পানীৰ উৎস",
        voice_input: "কণ্ঠ বাৰ্তা ৰেকৰ্ড কৰক",
        submit_report: "প্ৰতিবেদন দাখিল কৰক",
        emergency: "জৰুৰীকালীন SOS"
    },
    bn: {
        tagline: "জল স্বাস্থ্য মনিটর",
        dashboard: "ড্যাশবোর্ড",
        report: "লক্ষণ রিপোর্ট",
        alerts: "সতর্কতা",
        telemedicine: "টেলিমেডিসিন",
        online: "অনলাইন",
        offline: "অফলাইন",
        dashboard_title: "স্বাস্থ্য ড্যাশবোর্ড",
        total_reports: "মোট রিপোর্ট",
        active_alerts: "সক্রিয় সতর্কতা",
        risk_areas: "ঝুঁকিপূর্ণ এলাকা",
        risk_map: "ঝুঁকি মূল্যায়ন মানচিত্র",
        low_risk: "কম ঝুঁকি",
        medium_risk: "মাঝারি ঝুঁকি",
        high_risk: "উচ্চ ঝুঁকি",
        recent_reports: "সাম্প্রতিক রিপোর্ট",
        report_symptoms: "লক্ষণ রিপোর্ট করুন",
        report_description: "আপনার সম্প্রদায়ে পানি সম্পর্কিত স্বাস্থ্য সমস্যা ট্র্যাক করতে সাহায্য করুন",
        location: "অবস্থান",
        get_location: "বর্তমান অবস্থান পান",
        symptoms: "লক্ষণসমূহ (প্রযোজ্য সব নির্বাচন করুন)",
        diarrhea: "ডায়রিয়া",
        vomiting: "বমি",
        fever: "জ্বর",
        stomach_pain: "পেট ব্যথা",
        dehydration: "পানিশূন্যতা",
        nausea: "বমি ভাব",
        water_source: "পানির উৎস",
        voice_input: "কণ্ঠ বার্তা রেকর্ড করুন",
        submit_report: "রিপোর্ট জমা দিন",
        emergency: "জরুরি SOS"
    },
    hi: {
        tagline: "जल स्वास्थ्य मॉनिटर",
        dashboard: "डैशबोर्ड",
        report: "लक्षण रिपोर्ट",
        alerts: "अलर्ट",
        telemedicine: "टेलीमेडिसिन",
        online: "ऑनलाइन",
        offline: "ऑफलाइन",
        dashboard_title: "स्वास्थ्य डैशबोर्ड",
        total_reports: "कुल रिपोर्ट",
        active_alerts: "सक्रिय अलर्ट",
        risk_areas: "जोखिम क्षेत्र",
        risk_map: "जोखिम मूल्यांकन मानचित्र",
        low_risk: "कम जोखिम",
        medium_risk: "मध्यम जोखिम",
        high_risk: "उच्च जोखिम",
        recent_reports: "हाल की रिपोर्ट",
        report_symptoms: "लक्षण रिपोर्ट करें",
        report_description: "अपने समुदाय में पानी संबंधी स्वास्थ्य समस्याओं को ट्रैक करने में मदद करें",
        location: "स्थान",
        get_location: "वर्तमान स्थान प्राप्त करें",
        symptoms: "लक्षण (सभी लागू का चयन करें)",
        diarrhea: "दस्त",
        vomiting: "उल्टी",
        fever: "बुखार",
        stomach_pain: "पेट दर्द",
        dehydration: "निर्जलीकरण",
        nausea: "मतली",
        water_source: "पानी का स्रोत",
        voice_input: "आवाज संदेश रिकॉर्ड करें",
        submit_report: "रिपोर्ट जमा करें",
        emergency: "आपातकालीन SOS"
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check online/offline status
    updateOnlineStatus();
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    // Initialize map
    initializeMap();
    
    // Load stored data
    loadStoredData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update dashboard stats
    updateDashboardStats();
    
    // Load recent reports
    loadRecentReports();
    
    // Load alerts
    loadAlerts();
    
    // Initialize service worker for offline functionality
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    }
}

function updateOnlineStatus() {
    isOffline = !navigator.onLine;
    const indicator = document.getElementById('offlineIndicator');
    const dot = indicator.querySelector('.indicator-dot');
    const text = indicator.querySelector('span:last-child');
    const notification = document.getElementById('offlineNotification');
    
    if (isOffline) {
        dot.className = 'indicator-dot offline';
        text.textContent = getTranslation('offline');
        notification.classList.add('show');
    } else {
        dot.className = 'indicator-dot online';
        text.textContent = getTranslation('online');
        notification.classList.remove('show');
        // Sync offline data when coming back online
        syncOfflineData();
    }
}

function initializeMap() {
    // Initialize Leaflet map
    map = L.map('map').setView([26.2006, 92.9376], 8); // Centered on Assam, India
    
    // Use LocationIQ tile layers for better map quality
    L.tileLayer(`https://maps.locationiq.com/v3/streets/r/{z}/{x}/{y}.png?key=${LOCATIONIQ_API_KEY}`, {
        attribution: '© LocationIQ, © OpenStreetMap contributors',
        maxZoom: 18,
        id: 'streets'
    }).addTo(map);
    
    // Add map layer controls for different views
    const baseMaps = {
        "Streets": L.tileLayer(`https://maps.locationiq.com/v3/streets/r/{z}/{x}/{y}.png?key=${LOCATIONIQ_API_KEY}`, {
            attribution: '© LocationIQ, © OpenStreetMap contributors'
        }),
        "Satellite": L.tileLayer(`https://maps.locationiq.com/v3/hybrid/r/{z}/{x}/{y}.png?key=${LOCATIONIQ_API_KEY}`, {
            attribution: '© LocationIQ, © OpenStreetMap contributors'
        }),
        "Light": L.tileLayer(`https://maps.locationiq.com/v3/light/r/{z}/{x}/{y}.png?key=${LOCATIONIQ_API_KEY}`, {
            attribution: '© LocationIQ, © OpenStreetMap contributors'
        })
    };
    
    L.control.layers(baseMaps).addTo(map);
    
    // Add sample risk areas
    addSampleRiskAreas();
}

function addSampleRiskAreas() {
    // Sample data for demonstration
    const riskAreas = [
        { lat: 26.1445, lng: 91.7362, risk: 'high', cases: 15, area: 'Guwahati Central' },
        { lat: 26.7509, lng: 93.1067, risk: 'medium', cases: 8, area: 'Jorhat' },
        { lat: 27.4728, lng: 94.9120, risk: 'low', cases: 3, area: 'Dibrugarh' },
        { lat: 26.9124, lng: 92.6203, risk: 'medium', cases: 6, area: 'Tezpur' },
        { lat: 24.8333, lng: 92.7789, risk: 'high', cases: 12, area: 'Silchar' }
    ];
    
    riskAreas.forEach(area => {
        const color = area.risk === 'high' ? '#F44336' : 
                     area.risk === 'medium' ? '#FF9800' : '#4CAF50';
        
        const circle = L.circleMarker([area.lat, area.lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.7,
            radius: area.cases * 2
        }).addTo(map);
        
        circle.bindPopup(`
            <strong>${area.area}</strong><br>
            Risk Level: ${area.risk}<br>
            Reported Cases: ${area.cases}
        `);
    });
}

function setupEventListeners() {
    // Form submission
    document.getElementById('symptomForm').addEventListener('submit', handleSymptomSubmission);
    
    // Voice input
    document.getElementById('voiceBtn').addEventListener('click', toggleVoiceInput);
    
    // Location detection
    document.getElementById('getLocationBtn').addEventListener('click', getCurrentLocation);
    
    // Emergency button
    document.getElementById('emergencyBtn').addEventListener('click', handleEmergency);
    
    // Notification permission
    document.getElementById('enableNotifications').addEventListener('click', requestNotificationPermission);
    
    // Location search functionality
    const locationInput = document.getElementById('location');
    if (locationInput) {
        // Add search suggestions as user types
        let searchTimeout;
        locationInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            const query = e.target.value;
            
            if (query.length > 2 && !isOffline) {
                searchTimeout = setTimeout(() => {
                    searchLocations(query);
                }, 300);
            }
        });
    }
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to corresponding nav button
    event.target.classList.add('active');
    
    // Resize map if dashboard is shown
    if (sectionId === 'dashboard') {
        setTimeout(() => {
            map.invalidateSize();
        }, 300);
    }
}

function changeLanguage(lang) {
    currentLanguage = lang;
    updateTranslations();
    
    // Store language preference
    localStorage.setItem('swasthyajal_language', lang);
}

function updateTranslations() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key);
        if (translation) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
}

function getTranslation(key) {
    return translations[currentLanguage] && translations[currentLanguage][key] 
        ? translations[currentLanguage][key] 
        : translations.en[key] || key;
}

function handleSymptomSubmission(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const symptoms = [];
    formData.getAll('symptoms').forEach(symptom => symptoms.push(symptom));
    
    const report = {
        id: Date.now(),
        location: formData.get('location'),
        symptoms: symptoms,
        description: formData.get('description'),
        waterSource: formData.get('waterSource'),
        timestamp: new Date().toISOString(),
        synced: !isOffline
    };
    
    // Add to reports array
    symptomReports.push(report);
    
    // Store in localStorage for offline support
    localStorage.setItem('swasthyajal_reports', JSON.stringify(symptomReports));
    
    // Show success message
    showNotification('Report submitted successfully!', 'success');
    
    // Reset form
    event.target.reset();
    
    // Update dashboard
    updateDashboardStats();
    loadRecentReports();
    
    // Analyze for potential outbreak
    analyzeOutbreakRisk(report);
}

function toggleVoiceInput() {
    const voiceBtn = document.getElementById('voiceBtn');
    const voiceStatus = document.getElementById('voiceStatus');
    
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = getCurrentLanguageCode();
        
        if (voiceBtn.classList.contains('recording')) {
            // Stop recording
            recognition.stop();
            voiceBtn.classList.remove('recording');
            voiceStatus.textContent = '';
        } else {
            // Start recording
            voiceBtn.classList.add('recording');
            voiceStatus.textContent = 'Listening...';
            
            recognition.start();
            
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                document.getElementById('description').value += ' ' + transcript;
                voiceBtn.classList.remove('recording');
                voiceStatus.textContent = 'Voice input completed';
            };
            
            recognition.onerror = function(event) {
                voiceBtn.classList.remove('recording');
                voiceStatus.textContent = 'Voice input failed. Please try again.';
            };
            
            recognition.onend = function() {
                voiceBtn.classList.remove('recording');
                if (voiceStatus.textContent === 'Listening...') {
                    voiceStatus.textContent = 'Voice input completed';
                }
            };
        }
    } else {
        voiceStatus.textContent = 'Voice input not supported in this browser';
    }
}

function getCurrentLanguageCode() {
    const langCodes = {
        'en': 'en-US',
        'as': 'as-IN',
        'bn': 'bn-IN',
        'hi': 'hi-IN'
    };
    return langCodes[currentLanguage] || 'en-US';
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        showNotification('Getting your location...', 'info');
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // Use LocationIQ reverse geocoding to get readable address
                reverseGeocode(lat, lng);
            },
            function(error) {
                showNotification('Unable to detect location. Please enter manually.', 'error');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    } else {
        showNotification('Geolocation not supported by this browser.', 'error');
    }
}

// LocationIQ Reverse Geocoding function
async function reverseGeocode(lat, lng) {
    try {
        const url = `${LOCATIONIQ_BASE_URL}/reverse.php?key=${LOCATIONIQ_API_KEY}&lat=${lat}&lon=${lng}&format=json&addressdetails=1`;
        
        if (isOffline) {
            // Fallback to coordinates if offline
            document.getElementById('location').value = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
            showNotification('Location detected (coordinates only - offline mode)', 'success');
            return;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.display_name) {
            // Format address for northeast India context
            const address = formatLocationAddress(data);
            document.getElementById('location').value = address;
            showNotification('Location detected successfully!', 'success');
            
            // Add marker to map if it's visible
            if (map && document.getElementById('dashboard').classList.contains('active')) {
                const marker = L.marker([lat, lng]).addTo(map);
                marker.bindPopup(`<strong>Your Location</strong><br>${address}`).openPopup();
                map.setView([lat, lng], 12);
            }
        } else {
            // Fallback to coordinates
            document.getElementById('location').value = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
            showNotification('Location detected (coordinates only)', 'success');
        }
    } catch (error) {
        console.error('Reverse geocoding error:', error);
        // Fallback to coordinates
        document.getElementById('location').value = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        showNotification('Location detected (coordinates only)', 'success');
    }
}

// Format address specifically for northeast India
function formatLocationAddress(data) {
    const address = data.address;
    const parts = [];
    
    // Add village/hamlet/neighborhood
    if (address.village) parts.push(address.village);
    else if (address.hamlet) parts.push(address.hamlet);
    else if (address.neighbourhood) parts.push(address.neighbourhood);
    else if (address.suburb) parts.push(address.suburb);
    
    // Add town/city
    if (address.town) parts.push(address.town);
    else if (address.city) parts.push(address.city);
    
    // Add state district
    if (address.state_district && address.state_district !== address.city && address.state_district !== address.town) {
        parts.push(address.state_district);
    }
    
    // Add state
    if (address.state) parts.push(address.state);
    
    return parts.length > 0 ? parts.join(', ') : data.display_name;
}

// LocationIQ Forward Geocoding (Search) function
async function searchLocations(query) {
    try {
        const url = `${LOCATIONIQ_BASE_URL}/search.php?key=${LOCATIONIQ_API_KEY}&q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5&countrycodes=in&bounded=1&viewbox=88.0,28.5,98.0,24.0`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data && data.length > 0) {
            showLocationSuggestions(data);
        }
    } catch (error) {
        console.error('Location search error:', error);
    }
}

// Show location search suggestions
function showLocationSuggestions(suggestions) {
    // Remove existing suggestions
    const existingDropdown = document.querySelector('.location-suggestions');
    if (existingDropdown) {
        existingDropdown.remove();
    }
    
    const locationInput = document.getElementById('location');
    const dropdown = document.createElement('div');
    dropdown.className = 'location-suggestions';
    dropdown.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
    `;
    
    suggestions.forEach(suggestion => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.style.cssText = `
            padding: 0.75rem;
            border-bottom: 1px solid #eee;
            cursor: pointer;
            transition: background-color 0.2s;
        `;
        
        const address = formatLocationAddress(suggestion);
        item.textContent = address;
        
        item.addEventListener('click', () => {
            locationInput.value = address;
            dropdown.remove();
            
            // Add marker to map if visible
            if (map && document.getElementById('dashboard').classList.contains('active')) {
                const lat = parseFloat(suggestion.lat);
                const lng = parseFloat(suggestion.lon);
                const marker = L.marker([lat, lng]).addTo(map);
                marker.bindPopup(`<strong>Selected Location</strong><br>${address}`);
                map.setView([lat, lng], 12);
            }
        });
        
        item.addEventListener('mouseenter', () => {
            item.style.backgroundColor = '#f0f0f0';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.backgroundColor = 'white';
        });
        
        dropdown.appendChild(item);
    });
    
    // Position dropdown relative to input
    const inputRect = locationInput.getBoundingClientRect();
    const formGroup = locationInput.closest('.form-group');
    formGroup.style.position = 'relative';
    formGroup.appendChild(dropdown);
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function closeDropdown(e) {
        if (!formGroup.contains(e.target)) {
            dropdown.remove();
            document.removeEventListener('click', closeDropdown);
        }
    });
}

function handleEmergency() {
    // Simulate emergency alert
    const emergencyAlert = {
        id: Date.now(),
        type: 'emergency',
        message: 'Emergency SOS activated. Help is on the way.',
        timestamp: new Date().toISOString(),
        location: document.getElementById('location').value || 'Unknown'
    };
    
    healthAlerts.unshift(emergencyAlert);
    localStorage.setItem('swasthyajal_alerts', JSON.stringify(healthAlerts));
    
    showNotification('Emergency alert sent! Help is on the way.', 'emergency');
    
    // Get current location for emergency if available
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                emergencyAlert.coordinates = { lat, lng };
                
                // In a real application, this would trigger actual emergency services
                showNotification('Emergency services have been notified of your exact location.', 'info');
            },
            function(error) {
                showNotification('Emergency services have been notified.', 'info');
            }
        );
    } else {
        setTimeout(() => {
            showNotification('Emergency services have been notified.', 'info');
        }, 3000);
    }
}

function analyzeOutbreakRisk(report) {
    // Simple AI/ML simulation for outbreak prediction
    const recentReports = symptomReports.filter(r => {
        const reportTime = new Date(r.timestamp);
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        return reportTime > oneDayAgo;
    });
    
    // Check for clustering of similar symptoms
    const symptomCounts = {};
    recentReports.forEach(r => {
        r.symptoms.forEach(symptom => {
            symptomCounts[symptom] = (symptomCounts[symptom] || 0) + 1;
        });
    });
    
    // Alert if threshold exceeded
    Object.entries(symptomCounts).forEach(([symptom, count]) => {
        if (count >= 3) { // Threshold for potential outbreak
            const alert = {
                id: Date.now() + Math.random(),
                type: 'outbreak',
                level: count >= 5 ? 'high' : 'medium',
                message: `Potential outbreak detected: Increased reports of ${symptom} in the area.`,
                timestamp: new Date().toISOString(),
                symptom: symptom,
                cases: count
            };
            
            healthAlerts.unshift(alert);
            localStorage.setItem('swasthyajal_alerts', JSON.stringify(healthAlerts));
            
            // Send notification if permissions granted
            if (Notification.permission === 'granted') {
                new Notification('Health Alert', {
                    body: alert.message,
                    icon: '/icon-192x192.png'
                });
            }
        }
    });
    
    loadAlerts();
}

function loadStoredData() {
    // Load stored reports
    const storedReports = localStorage.getItem('swasthyajal_reports');
    if (storedReports) {
        symptomReports = JSON.parse(storedReports);
    }
    
    // Load stored alerts
    const storedAlerts = localStorage.getItem('swasthyajal_alerts');
    if (storedAlerts) {
        healthAlerts = JSON.parse(storedAlerts);
    }
    
    // Load language preference
    const storedLanguage = localStorage.getItem('swasthyajal_language');
    if (storedLanguage) {
        currentLanguage = storedLanguage;
        document.getElementById('languageSelect').value = storedLanguage;
        updateTranslations();
    }
}

function updateDashboardStats() {
    document.getElementById('totalReports').textContent = symptomReports.length;
    document.getElementById('activeAlerts').textContent = healthAlerts.filter(a => {
        const alertTime = new Date(a.timestamp);
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        return alertTime > oneDayAgo;
    }).length;
    
    // Calculate risk areas (simplified)
    const riskAreas = new Set();
    symptomReports.forEach(report => {
        if (report.symptoms.length >= 2) {
            riskAreas.add(report.location);
        }
    });
    document.getElementById('riskAreas').textContent = riskAreas.size;
}

function loadRecentReports() {
    const reportsList = document.getElementById('reportsList');
    const recentReports = symptomReports.slice(-5).reverse();
    
    reportsList.innerHTML = recentReports.map(report => `
        <div class="report-item">
            <div class="report-header">
                <strong>${report.location}</strong>
                <span class="report-time">${new Date(report.timestamp).toLocaleString()}</span>
            </div>
            <div class="report-symptoms">
                Symptoms: ${report.symptoms.join(', ')}
            </div>
            <div class="report-source">
                Water Source: ${report.waterSource}
            </div>
        </div>
    `).join('');
}

function loadAlerts() {
    const alertsList = document.getElementById('alertsList');
    const recentAlerts = healthAlerts.slice(0, 10);
    
    if (recentAlerts.length === 0) {
        alertsList.innerHTML = '<div class="no-alerts">No recent alerts</div>';
        return;
    }
    
    alertsList.innerHTML = recentAlerts.map(alert => `
        <div class="alert-item ${alert.level || 'medium'}">
            <div class="alert-header">
                <strong>${alert.type === 'emergency' ? '🚨 Emergency' : '⚠️ Health Alert'}</strong>
                <span class="alert-time">${new Date(alert.timestamp).toLocaleString()}</span>
            </div>
            <div class="alert-message">${alert.message}</div>
        </div>
    `).join('');
}

function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(function(permission) {
            if (permission === 'granted') {
                showNotification('Notifications enabled successfully!', 'success');
                // Send a test notification
                new Notification('SwasthyaJal', {
                    body: 'You will now receive health alerts and updates.',
                    icon: '/icon-192x192.png'
                });
            } else {
                showNotification('Notification permission denied.', 'error');
            }
        });
    }
}

function syncOfflineData() {
    // Sync unsynced reports when coming back online
    const unsyncedReports = symptomReports.filter(report => !report.synced);
    
    if (unsyncedReports.length > 0) {
        // In a real application, this would send data to server
        // For demo, we'll just mark as synced
        unsyncedReports.forEach(report => {
            report.synced = true;
        });
        
        localStorage.setItem('swasthyajal_reports', JSON.stringify(symptomReports));
        showNotification(`${unsyncedReports.length} reports synced successfully!`, 'success');
    }
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : type === 'emergency' ? '#FF5722' : '#2196F3'};
        color: white;
        padding: 1rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1002;
        animation: slideIn 0.3s ease-in;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Telemedicine functions
function startVideoConsultation() {
    showNotification('Connecting to video consultation service...', 'info');
    // In a real application, this would integrate with telemedicine platforms
    setTimeout(() => {
        showNotification('Video consultation feature coming soon!', 'info');
    }, 2000);
}

function startChatConsultation() {
    showNotification('Connecting to chat consultation service...', 'info');
    // In a real application, this would open a chat interface
    setTimeout(() => {
        showNotification('Chat consultation feature coming soon!', 'info');
    }, 2000);
}

function emergencyContact() {
    const emergencyNumber = '+91-108'; // National Emergency Number for India
    showNotification(`Calling emergency services at ${emergencyNumber}...`, 'emergency');
    
    // In a real application, this would initiate an actual call
    // For demo purposes, we'll simulate the emergency response
    setTimeout(() => {
        showNotification('Emergency services have been contacted. Help is on the way.', 'success');
    }, 3000);
}

// Add CSS for notifications dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .report-item {
        background: #f9f9f9;
        padding: 1rem;
        border-radius: 5px;
        margin-bottom: 0.5rem;
        border-left: 4px solid #2196F3;
    }
    
    .report-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
    }
    
    .report-time {
        font-size: 0.8rem;
        color: #666;
    }
    
    .report-symptoms, .report-source {
        font-size: 0.9rem;
        color: #555;
        margin-bottom: 0.25rem;
    }
    
    .no-alerts {
        text-align: center;
        color: #666;
        font-style: italic;
        padding: 2rem;
    }
    
    .alert-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
    }
    
    .alert-time {
        font-size: 0.8rem;
        opacity: 0.7;
    }
    
    .alert-message {
        font-size: 0.9rem;
    }
`;
document.head.appendChild(style);