# nidawagani-digital-health-survey
A custom Google Apps Script survey engine for assessing digital health information behaviors in Thika Municipality, Kenya ; I made this during my Pharmacy Diploma.
# 🩺 NiDawaGani: Digital Health Survey Engine

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=google-sheets&logoColor=white)

## 📖 Project Overview
This repository contains the complete source code for a custom, mobile-first web application designed to conduct an academic research survey for the **School of Pharmacy at Mount Kenya University (Thika Campus)**. 

The study, titled *"Digital Health Information Sources Among Adult Internet Users in Thika Municipality,"* investigates how adults navigate health information online (via search engines, social media, and AI chatbots) and what actions they take afterward.

### The Problem: Why Not Just Use Google Forms?
Standard form builders cannot handle complex conditional logic without creating messy datasets and confusing respondent experiences. This custom application was engineered to solve three major research problems:
1. **Dynamic Routing:** The app calculates one of **5 distinct survey paths** (Active Search, Incidental Exposure, Both, Neither, Unsure) based on the respondent's initial answer, hiding irrelevant questions entirely.
2. **Dynamic Question Generation:** The "Trust" domain dynamically builds rating cards *only* for the sources the user specifically selected in the previous question.
3. **Strict 24-Column Data Mapping:** The Apps Script backend forces every submission into a strict, immutable 24-column schema in Google Sheets, ensuring the data is 100% analysis-ready for Excel/SPSS.

---

## ✨ Features & Design System ("Daylight Clinical")

*   **Visual Identity:** Uses a custom, calming medical palette featuring Evergreen (`#285843`), Soft Sage (`#EAF0EA`), and Charcoal.
*   **Dark Mode Toggle:** A seamless switch between Light and Dark themes using CSS Variables.
*   **Mobile-First UX:** Features a hidden "Phone Frame" on desktop, which snaps to full-screen on mobile devices. 
*   **Progressive Disclosure:** Complex definitions and estate descriptions are hidden inside smooth "Read More" accordions to prevent respondent fatigue.
*   **Smart UX:** Mutual exclusivity (e.g., selecting "Cannot remember" automatically deselects all other options) and a non-linear progress bar to encourage completion.
*   **Live Countdown:** A JavaScript timer that automatically closes the survey when the data collection deadline is reached.

---

## 🛠️ Technology Stack

*   **Frontend:** HTML5, CSS3 (Flexbox, CSS Variables, Animations), Vanilla JavaScript (State management, DOM manipulation).
*   **Backend:** Google Apps Script (Server-side routing, Data processing).
*   **Database:** Google Sheets (via `SpreadsheetApp` API).

---

## 🚀 How to Deploy (For Research Use)

If you wish to replicate or deploy this engine for your own research:

1. Go to [Google Apps Script](https://script.google.com/) and create a new project.
2. Create two files: `Code.gs` and `index.html`.
3. Paste the respective code into each file.
4. Create a new Google Sheet and copy its **Spreadsheet ID** (the long string of letters/numbers in the URL).
5. Paste this ID into `Code.gs` inside the `SPREADSHEET_ID` variable.
6. Click **Deploy > New Deployment**.
7. Select type: **Web App**.
8. Set **Execute as: Me** and **Who has access: Anyone**.
9. Deploy and share the generated URL.

---

## 🧠 Academic Context
**Researcher:** Ian Waihenya Gitarang'a  
**Registration Number:** DPT/2023/68462  
**Supervisor:** Dr. Michael Mungoma (MPSK)  
**Institution:** Mount Kenya University, School of Pharmacy  
**Target Population:** Adult internet users residing in Thika Municipality (Township, Kamenu, Hospital, Gatuanyaga, and Ngoliba wards).

This application was built to serve as the foundational data collection tool for the **NiDawaGani** initiative—a vision to bridge pharmacy, technology, and media to ensure health information is accessible, accurate, and grounded in everyday realities.
