Raghav Verma | Portfolio deployment

Open public/index.html to preview the site. There are no dependencies.
Edit public/index.html for content, styles.css for design and script.js for interactions.

1. Extract this ZIP. Create a GitHub repository and upload the public folder
   and README.txt at its root. Commit to main. Check that the repository
   contains public/index.html. Do not upload just the ZIP.
2. At https://dashboard.render.com choose New > Static Site. Connect the repository.
   Choose main, leave Root Directory empty, set Build Command to test -f public/index.html
   and Publish Directory to public. Click Deploy Static Site.
3. Check the assigned onrender.com URL. Open Settings > Custom Domains and add
   raghavz.me. Render will also add www.raghavz.me and redirect it to the root.
4. In Namecheap, open Domain List > Manage > Advanced DNS > Host Records.
   Replace conflicting web records for @ and www, including parking, URL redirects
   and AAAA records for those two hosts. Leave email, TXT and other hosts alone.
   Use Automatic TTL and save these records.

   A Record      @       216.24.57.1
   CNAME Record  www     your actual Render hostname ending in .onrender.com

   Use only the hostname for www, without https:// or any path.
5. Click Verify in Render for each pending domain. Allow time for DNS and TLS.
   Test https://raghavz.me and https://www.raghavz.me after verification.
   Future pushes to main redeploy automatically when auto-deploy is enabled.

Official guides
https://render.com/docs/static-sites
https://render.com/docs/custom-domains
https://render.com/docs/configure-namecheap-dns
