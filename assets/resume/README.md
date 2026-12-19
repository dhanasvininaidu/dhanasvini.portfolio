# Resume Directory

This folder is the designated placeholder for Dhanasvini Naidu's resume PDF.

## How to Enable Resume Download

1. Save your resume PDF into this folder as:
   `Dhanasvini_Naidu_Resume.pdf`
2. Open `js/config.js`.
3. Update the `resume` block:
   ```js
   resume: {
     enabled: true,
     filePath: "assets/resume/Dhanasvini_Naidu_Resume.pdf",
     fileName: "Dhanasvini_Naidu_Resume.pdf",
     lastUpdated: "Month YYYY",
   }
   ```
4. Save and redeploy. The **Download Resume** button on the website will automatically download your PDF file instead of displaying the placeholder notice.
