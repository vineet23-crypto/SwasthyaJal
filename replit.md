# SwasthyaJal - Water Health Monitor

## Overview

SwasthyaJal is a Progressive Web Application (PWA) designed as a water-borne disease detection and prevention platform specifically targeting rural northeast India. The application enables community health monitoring by allowing users to report water-related health symptoms, view risk assessments on interactive maps, and access telemedicine services. The platform supports multiple regional languages (English, Assamese, Bengali, Hindi) and functions both online and offline to ensure accessibility in areas with limited internet connectivity.

## Recent Changes

### September 8, 2025 - Complete SwasthyaJal Platform Implementation
- Created comprehensive water health monitoring platform with all core features
- Implemented dashboard with interactive GIS mapping using Leaflet.js
- Built symptom reporting system with voice input and multilingual support
- Added offline-first design with service worker and local storage
- Integrated alert system with AI-driven outbreak detection
- Implemented telemedicine features and emergency SOS functionality
- Added Progressive Web App capabilities with manifest and service worker
- Completed multilingual support for English, Assamese, Bengali, and Hindi

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a vanilla JavaScript single-page application (SPA) architecture with a modular design:

- **Client-side rendering**: All UI interactions are handled through JavaScript without a backend framework
- **Section-based navigation**: The app uses a tab-based interface with sections for Dashboard, Report Symptoms, Alerts, and Telemedicine
- **Progressive Web App (PWA)**: Implements service worker for offline functionality and app-like experience
- **Responsive design**: CSS flexbox and grid layouts ensure mobile-first responsive behavior

### Multilingual Support
The application implements client-side internationalization:

- **Translation system**: Uses a JavaScript object-based translation system supporting 4 languages
- **Dynamic content switching**: Real-time language switching without page reloads
- **Localized UI elements**: All user-facing text is translatable through data attributes

### Offline Capabilities
Robust offline functionality is implemented through service workers:

- **Cache-first strategy**: Critical assets are cached for offline access
- **Data persistence**: Local storage for symptom reports and health data when offline
- **Network status detection**: Visual indicators show online/offline status
- **Background sync**: Queues data for synchronization when connectivity returns

### Data Management
Client-side data management using browser storage:

- **Local arrays**: In-memory storage for symptom reports, health alerts, and medical history
- **Browser storage**: Persistent data storage using localStorage/sessionStorage
- **No backend dependency**: All data operations happen client-side for offline capability

### Mapping Integration
Interactive mapping functionality for geographical health data:

- **Leaflet.js integration**: Lightweight mapping library for risk assessment visualization
- **Geolocation support**: Browser-based location detection for symptom reporting
- **Risk zone visualization**: Color-coded mapping showing health risk areas

### Health Monitoring Features
Core health tracking capabilities:

- **Symptom reporting**: Multi-select symptom checkboxes with location tagging
- **Water source tracking**: Categorized water source selection for epidemiological data
- **Voice input support**: Audio recording capability for accessibility
- **Emergency SOS**: Quick emergency reporting functionality

## External Dependencies

### Frontend Libraries
- **Leaflet.js (v1.9.4)**: Interactive mapping and geolocation services loaded from CDN
- **Browser APIs**: Geolocation API, Web Speech API, Service Worker API, Local Storage API

### Progressive Web App Standards
- **Web App Manifest**: PWA configuration for app installation and branding
- **Service Worker**: Offline caching and background sync capabilities
- **Cache API**: Browser caching for offline resource management

### No Backend Dependencies
The application is designed as a standalone client-side application with no server dependencies, making it suitable for deployment on static hosting platforms and ensuring functionality in low-connectivity environments.