# Sopenow Assignment - Management Live Dashboard

This project is a designed for hospital management. it features data visualization of key metrics, doctor statistics, and zone-wise performance.

## Project Structure

The repository is organized into two main parts:
* **Reporting**: The front-end client application.
* **Reporting_Server**: The back-end Node.js/Express server.

## Features

* **Management Live Dashboard**: A comprehensive UI for tracking admissions and hospital performance.
* **Key Metrics**: Displays real-time data such as Registration Time, Total Visits, and Visit Time.
* **Doctor Statistics**: Searchable and paginated list of doctors, their patient counts, and time metrics.
* **Dynamic Data Fetching**: Retrieves data from a centralized JSON store via RESTful endpoints.
* **Interactive Charts**: Uses Chart.js for visual data representation.
* **Search Optimization**: Implements debouncing on the search input to minimize API load.

## Tech Stack

### Front-end
* **HTML5/SCSS**: Semantic structure and modular styling.
* **JavaScript (ES6 Modules)**: Modular logic for charts, statistics, and state management.
* **Chart.js**: Library for rendering dashboard charts.
* **FontAwesome**: Iconography for the dashboard interface.

### Back-end
* **Node.js & Express**: Server-side framework.
* **CORS**: Middleware to handle cross-origin requests from the client.
* **Dotenv**: Environment variable management.
* **FS & Path**: Core modules used to serve data from `management.json`.

## Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+ recommended)
* A browser with ES6 module support

### Installation

1. **Back-end Setup**:
   ```bash
   cd Reporting_Server
   npm install
