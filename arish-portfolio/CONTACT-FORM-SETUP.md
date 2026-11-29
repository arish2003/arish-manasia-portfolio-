Contact Form Integration & Deployment Guide
Project: Personal Portfolio Website
Contact Form Provider: Web3Forms
Hosting Platform: Vercel
CAPTCHA Protection: hCaptcha
Plan: Web3Forms Free

This document explains how the portfolio contact form works, how spam protection is configured, and how to test and deploy the integration safely.

Table of Contents
Integration Overview
Access Key & Security
hCaptcha Configuration
Web3Forms Dashboard Setup
Local Development & Testing
Vercel Deployment
Security Best Practices
Troubleshooting
Official Documentation
1. Integration Overview

The portfolio contact form uses Web3Forms to deliver visitor enquiries directly to the configured notification email address.

The integration follows a client-side submission model, which is supported by the Web3Forms Free Plan.

How It Works
text
       PORTFOLIO WEBSITE
              |
              v
       CONTACT FORM
              |
       Name / Email / Message
              |
              v
         hCaptcha
       Spam Protection
              |
              v
          Web3Forms
       Form Validation
              |
              v
      NOTIFICATION EMAIL
              |
              v
       Website Owner's Inbox

Features
Feature	Implementation
Form submission	Web3Forms API
Name validation	HTML form validation
Email validation	HTML email validation
CAPTCHA	hCaptcha
Spam protection	Web3Forms spam filter
Submission feedback	Success and error messages
Loading state	JavaScript
Duplicate submissions	Submission-state handling
Email notifications	Configured recipient inbox

The existing website design and contact section remain independent of the email delivery service.

2. Access Key & Security
Understanding the Web3Forms Access Key

The Web3Forms Access Key is designed for public frontend use. It identifies the form and allows the browser to submit enquiries to the service.

Important distinction:

The Access Key is not your Web3Forms account password.
It is not an hCaptcha secret key.
It is visible in the browser's page source and network requests.
A frontend .env file does not make it private.
Never expose account passwords or private API credentials in frontend code.
Why No Backend Is Required

The current integration sends submissions directly from the browser to Web3Forms.

For the Free Plan, this is the intended integration approach.

Do not introduce a Vercel Serverless Function simply to hide the Access Key. Web3Forms documents restrictions on server-side submissions, including IP safelisting and paid-plan requirements.

If the Access Key is abused, regenerate it from the Web3Forms dashboard and replace the old value in the website.

3. hCaptcha Configuration

hCaptcha adds a verification step to help distinguish genuine visitors from automated bots.

Free Plan Integration

Web3Forms provides a zero-configuration hCaptcha integration.

For this particular integration:

Requirement	Needed?
Separate hCaptcha account	No
Separate sitekey	No
Separate secret key	No
HTML CAPTCHA container	Yes
Web3Forms client script	Yes
HTML Implementation

Add the following element inside the contact form, before the submit button:

HTML
<div class="h-captcha" data-captcha="true"></div>

Load the Web3Forms Client Script

Add this script before the closing </body> tag:

HTML
<script
  src="https://web3forms.com/client/script.js"
  async
  defer>
</script>


The script handles the CAPTCHA integration and supplies the required verification response.

Security note: Never place an hCaptcha secret key in HTML or frontend JavaScript.

4. Web3Forms Dashboard Setup

Configure the form through the official dashboard.

Dashboard: https://app.web3forms.com/

Recommended Configuration
Setting	Configuration
Notification email	Your verified email address
Advanced Spam Filter	Enabled
Spam Protection Level	Strict
CAPTCHA Provider	hCaptcha
CAPTCHA Requirement	Mandatory, if available
Configuration Steps
Sign in to Web3Forms.
Open the form associated with your Access Key.
Navigate to Security / Spam Protection.
Enable Advanced Spam Filter.
Select Strict spam protection.
Enable hCaptcha and make it mandatory, if the setting is available.
Save your configuration.
Verify the notification email address.

Keep your actual notification email configured in the dashboard rather than publishing personal contact information in this documentation.

5. Local Development & Testing

Before deploying the updated portfolio, test the contact form locally.

Important: Localhost and hCaptcha

Some CAPTCHA configurations do not accept localhost or 127.0.0.1 as valid hostnames.

If your hCaptcha integration rejects localhost, you can try a development hostname.

For example:

text
dev.your-portfolio.example.com

Windows Configuration

Step 1 — Edit the hosts file

Open Notepad as Administrator.
Open the following file:
text
C:\Windows\System32\drivers\etc\hosts

Add this entry:
text
127.0.0.1 dev.your-portfolio.example.com


Step 2 — Start the local server

Open PowerShell or Command Prompt in your website project folder.

Run:

powershell
py -m http.server 8000


Step 3 — Open your development website

Visit:

text
http://dev.your-portfolio.example.com:8000/


Step 4 — Test the contact form

Navigate to the Contact section.
Enter a test name.
Enter a valid email address.
Write a short test message.
Complete the hCaptcha challenge.
Submit the form.
Check the success or error message.

Step 5 — Verify email delivery

Confirm that the notification arrives in the configured inbox.

Also check the Spam and Promotions folders.

To stop the local server, press:

text
Ctrl + C


Remove the temporary hosts-file entry when it is no longer needed.

macOS / Linux

Edit the hosts file:

bash
sudo nano /etc/hosts


Add:

text
127.0.0.1 dev.your-portfolio.example.com


Start the local server from your website directory:

bash
python3 -m http.server 8000


Open:

text
http://dev.your-portfolio.example.com:8000/

6. Vercel Deployment

Once local testing is successful, proceed with deployment.

Deployment platform: https://vercel.com/

Recommended Deployment Strategy

Do not immediately replace the existing production website.

First, create a Preview deployment and verify that everything works.

Deployment Checklist
Phase 1 — Prepare the Project
Confirm the updated website runs locally.
Verify that all images and assets load correctly.
Check that CSS and JavaScript files are included.
Confirm that the contact form works.
Ensure no private credentials or account passwords are committed.
Phase 2 — Create a Preview Deployment
Open your existing Vercel project.
Connect or update the project with the new website source.
Create a Preview deployment.
Wait for the build and deployment to complete.
Open the generated Preview URL over HTTPS.
Phase 3 — Test the Live Preview
Open the new website.
Check navigation and scrolling.
Test responsive layouts.
Check the contact form.
Complete the hCaptcha challenge.
Submit a test enquiry.
Confirm that the success message appears.
Verify email notification delivery.
Check the visitor's name, email and message.
Verify that Reply-To uses the visitor's email address.
Phase 4 — Replace the Production Website

Only after the Preview deployment has been tested and approved:

Promote the verified deployment to Production through Vercel.
Confirm that the existing production domain is assigned to the new deployment.
Open the production website.
Perform a final contact-form test.
Confirm that all pages and assets work correctly.

This approach avoids replacing a working production website with an untested deployment.

Do I Need to Change localhost in Web3Forms?

Your local development URL and your production URL are different.

For example:

Environment	Example URL
Local development	http://dev.your-portfolio.example.com:8000
Vercel Preview	https://your-project-preview.vercel.app
Production	https://your-portfolio.vercel.app

The Web3Forms form's Access Key remains the same when you deploy the same integration.

You generally do not need to regenerate the Access Key just because the website URL changes.

If your Web3Forms dashboard has domain restrictions enabled, update the allowed domain configuration to include your production domain. Check the provider's plan limitations before relying on this feature.

7. Security Best Practices

Follow these practices to keep the integration reliable.

Security Measure	Recommendation
Web3Forms Access Key	Use only as intended for frontend integration
Account password	Never expose
hCaptcha secret	Never expose
CAPTCHA	Keep enabled
Advanced Spam Filter	Keep enabled
Spam protection	Use Strict if it doesn't block genuine submissions
GitHub repository	Do not commit private credentials
.env files	Add to .gitignore when used for private configuration
Deployment	Test Preview before Production
Access Key abuse	Regenerate if necessary
Example .gitignore

If your project uses environment files for other private configuration, add:

gitignore
# Environment variables
.env
.env.*
!.env.example

# Dependencies
node_modules/

# Debug logs
*.log

# Operating system files
.DS_Store
Thumbs.db


Note: The Web3Forms frontend Access Key is not made private by storing it in a frontend .env file.

8. Troubleshooting
CAPTCHA Does Not Appear

Possible causes:

Web3Forms client script is blocked.
The CAPTCHA container is missing.
Browser extensions are blocking external scripts.
The CAPTCHA provider has not finished loading.

What to check:

Inspect the HTML form.
Confirm the data-captcha="true" attribute.
Check the browser console.
Inspect the Network tab for blocked scripts.
Reload the page and test again.
CAPTCHA Fails During Local Testing
Check whether the CAPTCHA provider accepts your development hostname.
Try a development hostname instead of localhost.
Check for JavaScript errors.
Confirm that the correct form is configured in Web3Forms.
Form Submits but No Email Arrives
Check that your notification email is verified.
Check Spam and Promotions.
Open your Web3Forms dashboard.
Inspect the form submission history.
Confirm that the notification email is correct.
Invalid Access Key
Confirm that the key matches the intended form.
Check that it has not been regenerated.
Update the frontend if the previous key is no longer valid.
HTTP 403 Error

A 403 response may indicate an access restriction or an unsupported server-side submission configuration.

For the Free Plan, use the documented browser-side integration rather than an unapproved server-side proxy.

9. Official Documentation

For additional information and troubleshooting, refer to the official documentation.

Resource	Link
Web3Forms Dashboard	https://app.web3forms.com/
Web3Forms hCaptcha Guide	https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha
Web3Forms API Reference	https://docs.web3forms.com/getting-started/api-reference
Web3Forms Troubleshooting	https://docs.web3forms.com/getting-started/troubleshooting
Web3Forms Pricing	https://web3forms.com/pricing
hCaptcha Documentation	https://docs.hcaptcha.com/
Vercel Documentation	https://vercel.com/docs
Final Deployment Checklist

Before considering the integration complete, verify the following:

Contact form works locally.
hCaptcha appears and can be completed.
Web3Forms accepts the submission.
Notification email arrives successfully.
Spam protection remains enabled.
Vercel Preview deployment works.
Contact form works on the Preview URL.
Existing website functionality is preserved.
Production deployment is approved.
Final production contact-form test succeeds.

Status: Ready for deployment after successful local testing and Preview verification.

Documentation for the portfolio contact form integration. Replace example hostnames and email placeholders with your own configuration when following these instructions.