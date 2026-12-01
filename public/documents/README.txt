Company Profile PDF Upload Folder
=================================

Upload your Company Profile PDF into this folder with the exact filename:

  company-profile.pdf

Live URL on the website:
  https://ess.ae/documents/company-profile.pdf

Server paths (upload to whichever folder serves your live site):
  - GoDaddy cPanel / Apache static root: public_html/documents/company-profile.pdf
  - Node.js / Express server:            dist/documents/company-profile.pdf (or public/documents/company-profile.pdf)

Notes:
  - Large PDF files (*.pdf in this folder) are ignored in .gitignore so GitHub's 100 MB limit will not block deployments.
  - Upload/request size limits are configured up to 1024M (1 GB) in .htaccess, .user.ini, web.config, and server.js / server.cjs.
