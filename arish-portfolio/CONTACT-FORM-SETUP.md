
# 📩 Contact Form Integration & Deployment Guide

**Project:** Personal Portfolio Website  
**Form Provider:** Web3Forms  
**Hosting Platform:** Vercel  
**CAPTCHA Protection:** hCaptcha  
**Subscription:** Web3Forms Free Plan

This documentation explains how the portfolio contact form works, how spam protection is configured, and how to safely test and deploy the integration.

---

## 📑 Table of Contents

1. [Integration Overview](#-1-integration-overview)
2. [Access Key & Security](#-2-access-key--security)
3. [hCaptcha Configuration](#-3-hcaptcha-configuration)
4. [Web3Forms Dashboard Setup](#-4-web3forms-dashboard-setup)
5. [Local Development & Testing](#-5-local-development--testing)
6. [Vercel Deployment](#-6-vercel-deployment)
7. [Security Best Practices](#-7-security-best-practices)
8. [Troubleshooting](#-8-troubleshooting)
9. [Official Documentation](#-9-official-documentation)
10. [Final Deployment Checklist](#-10-final-deployment-checklist)
---

## 📌 1. Integration Overview

The portfolio contact form uses **Web3Forms** to deliver visitor enquiries directly to the configured notification email address.

The integration follows a client-side submission model, which is supported by the Web3Forms Free Plan.

### 🔄 How It Works

```text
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
        WEBSITE OWNER'S INBOX
```

### ✨ Integration Features

| Feature | Implementation |
|:---|:---|
| Form Submission | Web3Forms API |
| Name Validation | HTML Form Validation |
| Email Validation | HTML Email Validation |
| CAPTCHA | hCaptcha |
| Spam Protection | Web3Forms Spam Filter |
| Submission Feedback | Success & Error Messages |
| Loading State | JavaScript |
| Duplicate Submissions | Submission-State Handling |
| Email Notifications | Configured Recipient Inbox |

**Note:** The website's existing design and contact section remain independent of the email delivery service.

---

## 🔐 2. Access Key & Security

### Understanding the Web3Forms Access Key

The Web3Forms Access Key is designed for public frontend use. It identifies the form and allows the browser to submit enquiries to the service.

**Important distinctions:**

- The Access Key is not your Web3Forms account password.
- It is not an hCaptcha secret key.
- It is visible in browser page source and network requests by design.
- A frontend `.env` file does not make it private.
- Never expose account passwords or private API credentials in frontend code.

### Why No Backend Is Required

The current integration sends submissions directly from the browser to Web3Forms.

For the Free Plan, this is the intended integration approach.

⚠️ **Important:** Do not introduce a Vercel Serverless Function simply to hide the Access Key. Web3Forms documents restrictions on server-side submissions, including IP safelisting and paid-plan requirements.

If the Access Key is abused, regenerate it through the Web3Forms dashboard and replace the previous value in the website.

---

## 🛡️ 3. hCaptcha Configuration

hCaptcha adds a verification step to help distinguish genuine visitors from automated bots.

### Free Plan Integration

Web3Forms provides a zero-configuration hCaptcha integration.

For this particular integration:

| Requirement | Needed? |
|:---|:---:|
| Separate hCaptcha Account | ❌ No |
| Separate Sitekey | ❌ No |
| Separate Secret Key | ❌ No |
| HTML CAPTCHA Container | ✅ Yes |
| Web3Forms Client Script | ✅ Yes |

### HTML Implementation

Add the following element inside the contact form, before the submit button:

```html
<div class="h-captcha" data-captcha="true"></div>
```

### Load the Web3Forms Client Script

Add this script before the closing `</body>` tag:

```html
<script
  src="https://web3forms.com/client/script.js"
  async
  defer>
</script>
```

The script handles the CAPTCHA integration and supplies the required verification response.

⚠️ **Security Note:** Never place an hCaptcha secret key in HTML or frontend JavaScript.

---

## ⚙️ 4. Web3Forms Dashboard Setup

Configure the form through the official dashboard:

🔗 **Dashboard:** https://app.web3forms.com/

### Recommended Configuration

| Setting | Configuration |
|:---|:---|
| Notification Email | Your verified email address |
| Advanced Spam Filter | Enabled |
| Spam Protection Level | Strict |
| CAPTCHA Provider | hCaptcha |
| CAPTCHA Requirement | Mandatory, if available |

### Configuration Steps

1. Sign in to the Web3Forms dashboard.
2. Open the form associated with your Access Key.
3. Navigate to **Security / Spam Protection**.
4. Enable **Advanced Spam Filter**.
5. Select **Strict** spam protection.
6. Enable hCaptcha and make it mandatory, if the setting is available.
7. Save your configuration.
8. Verify the notification email address.

**Important:** Keep your actual notification email configured in the dashboard rather than publishing personal contact information in this documentation.

---

## 💻 5. Local Development & Testing

Before deploying the updated portfolio, test the contact form locally.

### ⚠️ Important: Localhost and hCaptcha

Some CAPTCHA configurations do not accept `localhost` or `127.0.0.1` as valid hostnames.

If your hCaptcha integration rejects localhost, you can try using a development hostname.

Example:

```text
dev.your-portfolio.example.com
```

### 🪟 Windows Configuration

**Step 1 — Edit the hosts file**

1. Open Notepad as Administrator.
2. Open the following file:

```text
C:\Windows\System32\drivers\etc\hosts
```

3. Add this entry:

```text
127.0.0.1 dev.your-portfolio.example.com
```

**Step 2 — Start the local server**

Open PowerShell or Command Prompt in your website project folder.

Run:

```powershell
py -m http.server 8000
```

**Step 3 — Open your development website**

Visit:

```text
http://dev.your-portfolio.example.com:8000/
```

**Step 4 — Test the contact form**

1. Navigate to the Contact section.
2. Enter a test name.
3. Enter a valid email address.
4. Write a short test message.
5. Complete the hCaptcha challenge.
6. Submit the form.
7. Check the success or error message.

**Step 5 — Verify email delivery**

- Confirm that the notification arrives in the configured inbox.
- Check the Spam and Promotions folders.
- Verify the submitted name, email, and message.

To stop the local server, press:

```text
Ctrl + C
```

Remove the temporary hosts-file entry when it is no longer needed.

### 🍎 macOS / Linux Configuration

**Step 1 — Edit the hosts file**

```bash
sudo nano /etc/hosts
```

Add:

```text
127.0.0.1 dev.your-portfolio.example.com
```

**Step 2 — Start the local server**

Run the following command from your website directory:

```bash
python3 -m http.server 8000
```

**Step 3 — Open your development website**

```text
http://dev.your-portfolio.example.com:8000/
```

---

## 🚀 6. Vercel Deployment

Once local testing is successful, proceed with deployment.

🔗 **Deployment Platform:** https://vercel.com/

### Recommended Deployment Strategy

⚠️ **Do not immediately replace the existing production website.**

First, create a Preview deployment and verify that everything works correctly.

### Phase 1 — Prepare the Project

- [ ] Confirm the updated website runs locally.
- [ ] Verify that all images and assets load correctly.
- [ ] Check that CSS and JavaScript files are included.
- [ ] Confirm that the contact form works.
- [ ] Ensure no private credentials or account passwords are committed.

### Phase 2 — Create a Preview Deployment

1. Open your Vercel dashboard.
2. Connect or update the project with the new website source.
3. Create a Preview deployment.
4. Wait for the deployment to complete.
5. Open the generated Preview URL over HTTPS.

### Phase 3 — Test the Live Preview

- [ ] Open the new website.
- [ ] Check navigation and scrolling.
- [ ] Test responsive layouts.
- [ ] Check the contact form.
- [ ] Complete the hCaptcha challenge.
- [ ] Submit a test enquiry.
- [ ] Confirm that the success message appears.
- [ ] Verify email notification delivery.
- [ ] Check the visitor's name, email, and message.
- [ ] Verify that Reply-To uses the visitor's email address.

### Phase 4 — Replace the Production Website

Only after the Preview deployment has been tested and approved:

1. Promote the verified deployment to Production through Vercel.
2. Confirm that the existing production domain is assigned to the new deployment.
3. Open the production website.
4. Perform a final contact-form test.
5. Confirm that all pages and assets work correctly.

This approach avoids replacing a working production website with an untested deployment.

### 🌐 Do I Need to Change localhost in Web3Forms?

Your local development URL and production URL are different.

For example:

| Environment | Example URL |
|:---|:---|
| Local Development | `http://dev.your-portfolio.example.com:8000` |
| Vercel Preview | `https://your-project-preview.vercel.app` |
| Production | `https://your-portfolio.vercel.app` |

The Web3Forms Access Key remains the same when deploying the same integration.

You generally do not need to regenerate the Access Key simply because the website URL changes.

If your Web3Forms dashboard has domain restrictions enabled, update the allowed-domain configuration to include your production domain. Check the provider's plan limitations before relying on this feature.

---

## 🔒 7. Security Best Practices

Follow these practices to keep the integration secure and reliable.

| Security Measure | Recommendation |
|:---|:---|
| Web3Forms Access Key | Use only as intended for frontend integration |
| Account Password | Never expose |
| hCaptcha Secret | Never expose |
| CAPTCHA | Keep enabled |
| Advanced Spam Filter | Keep enabled |
| Spam Protection | Use Strict if it doesn't block genuine submissions |
| GitHub Repository | Do not commit private credentials |
| `.env` Files | Add to `.gitignore` when used for private configuration |
| Deployment | Test Preview before Production |
| Access Key Abuse | Regenerate if necessary |

### Example `.gitignore`

If your project uses environment files for other private configuration, add:

```gitignore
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
```

**Important:** The Web3Forms frontend Access Key is not made private by storing it in a frontend `.env` file.

---

## 🔧 8. Troubleshooting

### ❌ CAPTCHA Does Not Appear

**Possible causes:**

- Web3Forms client script is blocked.
- The CAPTCHA container is missing.
- Browser extensions are blocking external scripts.
- The CAPTCHA provider has not finished loading.

**What to check:**

1. Inspect the HTML form.
2. Confirm the `data-captcha="true"` attribute.
3. Check the browser console.
4. Inspect the Network tab for blocked scripts.
5. Reload the page and test again.

### ❌ CAPTCHA Fails During Local Testing

**Possible solutions:**

- Check whether the CAPTCHA provider accepts your development hostname.
- Try a development hostname instead of localhost.
- Check for JavaScript errors.
- Confirm that the correct form is configured in Web3Forms.

### 📩 Form Submits but No Email Arrives

**What to check:**

1. Verify that your notification email is confirmed.
2. Check Spam and Promotions folders.
3. Open your Web3Forms dashboard.
4. Inspect the form submission history.
5. Confirm that the notification email is correct.

### 🔑 Invalid Access Key

**Possible solutions:**

- Confirm that the key matches the intended form.
- Check whether it has been regenerated.
- Update the frontend if the previous key is no longer valid.

### 🚫 HTTP 403 Error

A 403 response may indicate an access restriction or an unsupported server-side submission configuration.

For the Free Plan, use the documented browser-side integration rather than an unapproved server-side proxy.

---

## 📚 9. Official Documentation

For additional information and troubleshooting, refer to the official documentation.

| Resource | Documentation |
|:---|:---|
| Web3Forms Dashboard | [Open Dashboard](https://app.web3forms.com/) |
| Web3Forms hCaptcha Guide | [View Documentation](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha) |
| Web3Forms API Reference | [View API Reference](https://docs.web3forms.com/getting-started/api-reference) |
| Web3Forms Troubleshooting | [View Troubleshooting](https://docs.web3forms.com/getting-started/troubleshooting) |
| Web3Forms Pricing | [View Pricing](https://web3forms.com/pricing) |
| hCaptcha Documentation | [View Documentation](https://docs.hcaptcha.com/) |
| Vercel Documentation | [View Documentation](https://vercel.com/docs) |

---

## ✅ 10. Final Deployment Checklist

Before considering the integration complete, verify the following:

### Local Testing
- [ ] Contact form works locally.
- [ ] hCaptcha appears and can be completed.
- [ ] Web3Forms accepts the submission.
- [ ] Notification email arrives successfully.
- [ ] Spam protection remains enabled.

### Preview Deployment
- [ ] Vercel Preview deployment works.
- [ ] Contact form works on the Preview URL.
- [ ] CAPTCHA verification succeeds.
- [ ] Email notification is received.
- [ ] Existing website functionality is preserved.

### Production Deployment
- [ ] Production deployment is approved.
- [ ] Existing production domain is connected correctly.
- [ ] Website loads successfully.
- [ ] Final production contact-form test succeeds.
- [ ] Email notification is received successfully.

---

## 🎯 Final Notes

**Status:** Ready for deployment after successful local testing and Preview verification.

This documentation serves as a reference for configuring, testing, securing, and maintaining the portfolio contact form integration.

💡 *Test carefully, deploy confidently, and keep your production website protected.*

**Documentation maintained for the Personal Portfolio Website.**
