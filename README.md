# HMCTS Test Automation Challenge – Login Functionality

## Overview

This repository contains a simple but robust **test automation framework** built using **Playwright with TypeScript**.  
The purpose of the framework is to automate and validate the **login functionality** of a web application, covering both **positive and negative scenarios**, while following modern test automation best practices.

The framework has been designed to be:
- Easy to understand and extend
- Reliable and maintainable
- Suitable for CI/CD execution
- Aligned with real-world testing approaches used in public sector and enterprise environments

The application under test is:
https://the-internet.herokuapp.com/login

---

## Technology Stack

- **Language:** TypeScript  
- **Test Framework:** Playwright Test  
- **Browser:** Chromium (configurable)  
- **Design Pattern:** Page Object Model (POM)  
- **Reporting:** Playwright HTML Reporter  
- **Version Control:** Git & GitHub  

---

## Project Structure
```bash
hmcts-test-automation-challenge/
│
├── pages/
│ └── loginPage.ts # Page Object for login page
│
├── tests/
│ └── login.spec.ts # Login test scenarios
│
├── playwright.config.ts # Global Playwright configuration
├── package.json # Project dependencies and scripts
├── README.md # Project documentation
```


## Design Approach

### Page Object Model (POM)
The login functionality is abstracted into a dedicated `LoginPage` class.  
This ensures:
- Separation of test logic from UI interactions
- Improved readability
- Easier maintenance if the UI changes

### Test Coverage
The test suite includes:
- **Positive scenario:** Valid username and password
- **Negative scenarios:**  
  - Invalid username  
  - Invalid password  
  - Validation error message assertions

### Stability & Reliability
- Explicit assertions are used to validate outcomes
- Playwright’s auto-waiting capabilities reduce flakiness
- Screenshots, videos, and traces are captured on failure for easier debugging

---

## Setup Instructions

### Prerequisites

Ensure the following are installed:
- **Node.js** (v18 or later recommended)
- **Git**

To verify:
```bash
node -v
git --version
