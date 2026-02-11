# EmailJS Setup Instructions

To make the contact form work and receive emails directly to Kushagrachaudhary196@gmail.com, follow these steps:

## 1. Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email address

## 2. Add Email Service
1. In your EmailJS dashboard, click "Add New Service"
2. Choose Gmail
3. Click "Connect Account" and authorize with your Gmail (Kushagrachaudhary196@gmail.com)
4. Name your service (e.g., "gmail_service")
5. Copy the **Service ID** - you'll need this

## 3. Create Email Template
1. Go to "Email Templates" in the dashboard
2. Click "Create New Template"
3. Use this template content:

**Subject:** New Contact Form Message: {{subject}}

**Body:**
```
You have a new message from your portfolio contact form:

Name: {{user_name}}
Email: {{user_email}}
Subject: {{subject}}

Message:
{{message}}
```

4. Save the template and copy the **Template ID**

## 4. Get Your Public Key
1. Go to "Account" > "General"
2. Copy your **Public Key**

## 5. Update Your Code
Open `/src/App.jsx` and replace these lines (around line 26-28):

```javascript
const serviceId = 'YOUR_SERVICE_ID'; // Replace with your Service ID
const templateId = 'YOUR_TEMPLATE_ID'; // Replace with your Template ID
const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your Public Key
```

With your actual values:
```javascript
const serviceId = 'service_xxxxx'; // Your actual Service ID
const templateId = 'template_xxxxx'; // Your actual Template ID
const publicKey = 'your_public_key'; // Your actual Public Key
```

## 6. Test the Form
1. Save the file
2. Refresh your website
3. Fill out the contact form
4. Click "Send Message"
5. Check your email (Kushagrachaudhary196@gmail.com)

## Troubleshooting
- If emails aren't arriving, check your EmailJS dashboard for delivery logs
- Make sure you verified your Gmail account in EmailJS
- Check your spam folder
- Free EmailJS accounts allow 200 emails per month

## Important Notes
- Your Public Key is safe to expose in the frontend code
- Service ID and Template ID are also safe in frontend
- EmailJS handles all the security and actual sending
- No backend server needed!
