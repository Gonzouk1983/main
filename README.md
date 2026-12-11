# Gonzo Hub

Upload all files in this folder to the root of your GitHub repository. In Settings > Pages, deploy from main / (root). Set custom domain to gonzouk.uk. Configure apex DNS for GitHub Pages following https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site. Keep existing application subdomain records unchanged. Enable HTTPS once available.

Edit applications.json to change default shortcuts. Browser edits are local overrides; clear the gonzo-apps localStorage key to reload defaults. Application links are not availability checks. Only Payment Diary URL was supplied by the owner; other configured links are proposed. No authentication is included: protect private apps separately. For local preview use python -m http.server 8000 in this directory.
