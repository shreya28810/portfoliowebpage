# Personal Resume & Bio-Data Website — Shreya Shetty

A multi-page, responsive personal Resume and Bio-data portfolio website built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery** for a college web development assignment and static deployment on **GitHub Pages**.

## Pages Included

1. **`index.html` (Home)** — Personal introduction, editable profile image placeholder, quick navigation CTAs (View Resume, View Bio-data, Explore Projects), About Me, career objective, academic highlights, interactive technical skills filter, and featured projects.
2. **`resume.html` (Resume)** — Structured resume layout with contact placeholders, career objective, educational qualifications table, categorized technical skills, project summaries, strengths, interests, editable hobbies section, declaration, signature block, and a **Print / Download as PDF** button (`window.print()`).
3. **`biodata.html` (Bio-data)** — Formal bio-data layout featuring a structured personal details table, educational qualifications table, interests, strengths, declaration, place/date/signature fields, and print support.
4. **`projects.html` (Projects)** — Dedicated showcase for **JobShield AI**, **AXIS**, **ScholarFind**, and **SmartSave**, complete with descriptions, key features, technology tags, optional screenshot placeholders, and interactive jQuery category filtering.
5. **`contact.html` (Contact)** — Contact details (including editable placeholders for email, phone, LinkedIn, and GitHub; location set to Karnataka, India) and an accessible validated contact form clearly marked as a frontend demonstration.

## Project Structure

```text
Resume-Website/
├── index.html
├── resume.html
├── biodata.html
├── projects.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── profile-photo.jpg
└── README.md
```

## Customizing

- Replace `images/profile-photo.jpg` with another portrait photo if needed (and update the `src` in `index.html` if you change the filename).
- Personal, academic, project, and contact details can be edited directly in the respective HTML files (`index.html`, `resume.html`, `biodata.html`, `projects.html`, `contact.html`).

## Running Locally

### Option 1: VS Code Live Server
1. Open the `Resume-Website` folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python Local HTTP Server
Run the following command inside the `Resume-Website` folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploying on GitHub Pages

All file paths and internal links are relative, and no backend server is required:

1. Create a new repository on GitHub (for example, `resume-website`).
2. Push all files from `Resume-Website/` to the `main` branch.
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes for GitHub Pages to publish your live site URL.
