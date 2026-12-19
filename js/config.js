/**
 * Portfolio Configuration — Dhanasvini Naidu
 * ---------------------------------------------------------------------------
 * Single source of truth for contact links, social profiles, and resume PDF.
 * All buttons, contact cards, hero links, and footer links read from here.
 */

window.PORTFOLIO_CONFIG = {
  owner: "Dhanasvini Naidu",

  contact: {
    email: "dhanasvininaidu9@gmail.com",
    github: "https://github.com/dhanasvininaidu",
    linkedin: "https://www.linkedin.com/in/dhanasvini-naidu-a550b33a9/",
  },

  // Authenticated GitHub repository link for owner-only edits & file uploads
  ownerEditUrl: "https://github.com/dhanasvininaidu/dhanasvini.portfolio",

  resume: {
    // To activate direct download:
    // 1. Place your real PDF at assets/resume/Dhanasvini_Naidu_Resume.pdf
    // 2. Change enabled to true below.
    enabled: false,
    filePath: "assets/resume/Dhanasvini_Naidu_Resume.pdf",
    fileName: "Dhanasvini_Naidu_Resume.pdf",
    unavailableMessage:
      "Resume PDF is currently being updated. You can request a copy via email.",
  },
};
