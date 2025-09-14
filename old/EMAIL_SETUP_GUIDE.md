# 📧 Free Email Setup Guide for Portfolio Contact Form

This guide will help you set up a **completely free** email service to receive messages from your portfolio contact form directly to your Gmail: `resham.deo1193@gmail.com`

## 🚀 Option 1: EmailJS (Recommended - 100% Free)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Add Gmail Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" from the list  
4. Connect your Gmail account: `resham.deo1193@gmail.com`
5. Note down the **Service ID** (e.g., `service_gn8dzop`)

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

```
Subject: New Contact Form Message from {{from_name}}

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Save the template and note the **Template ID** (e.g., `template_4l0x0xl`)

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key** (e.g., `2ayDh63et-3hVDcx_`)

### Step 5: Update Your Code
Replace these placeholders in `/public/js/script.js`:

```javascript
// Line 66: Replace YOUR_PUBLIC_KEY
emailjs.init("YOUR_ACTUAL_PUBLIC_KEY");

// Line 111: Replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID
emailjs.send('YOUR_ACTUAL_SERVICE_ID', 'YOUR_ACTUAL_TEMPLATE_ID', templateParams)
```

## 🚀 Option 2: Formspree (Alternative - Also Free)

### Step 1: Create Formspree Account
1. Go to [https://formspree.io/](https://formspree.io/)
2. Sign up for a free account
3. Verify your email

### Step 2: Create New Form
1. Click "New Form"
2. Set form name: "Portfolio Contact Form"
3. Set email to receive: `resham.deo1193@gmail.com`
4. Copy the form endpoint URL

### Step 3: Update Contact Form
Replace the form action in `/public/index.html`:

```html
<form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## 🚀 Option 3: Netlify Forms (If Deploying to Netlify)

### Step 1: Add Netlify Attribute
Add `data-netlify="true"` to your form:

```html
<form id="contactForm" data-netlify="true" name="contact">
```

### Step 2: Deploy to Netlify
1. Push your code to GitHub
2. Connect GitHub to Netlify
3. Deploy your site
4. Forms will automatically work!

## 📋 Quick Setup Checklist

### For EmailJS (Recommended):
- [ ] Create EmailJS account
- [ ] Add Gmail service
- [ ] Create email template
- [ ] Get Public Key, Service ID, and Template ID
- [ ] Update script.js with your keys
- [ ] Test the contact form

### For Formspree:
- [ ] Create Formspree account
- [ ] Create new form
- [ ] Update form action in HTML
- [ ] Test the contact form

## 🧪 Testing Your Setup

1. Start your server: `npm start`
2. Go to http://localhost:3000
3. Scroll to the contact form
4. Fill out and submit the form
5. Check your Gmail: `resham.deo1193@gmail.com`

## 📧 What You'll Receive

When someone fills out your contact form, you'll get an email like this:

```
Subject: New Contact Form Message from John Doe

From: John Doe (john@example.com)
Subject: Job Opportunity

Message:
Hi Resham, I saw your portfolio and I'm interested in discussing a job opportunity...

---
This message was sent from your portfolio contact form.
```

## 🔧 Troubleshooting

### Common Issues:
1. **Emails not sending**: Check your API keys are correct
2. **CORS errors**: Make sure you're using HTTPS in production
3. **Form not submitting**: Check browser console for errors

### Support:
- EmailJS: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- Formspree: [https://formspree.io/help/](https://formspree.io/help/)

## 💰 Cost: $0.00

All these options are completely free for personal use and will handle hundreds of emails per month without any cost!

---

**Next Steps:**
1. Choose EmailJS (recommended) or Formspree
2. Follow the setup steps
3. Update your code with the API keys
4. Test your contact form
5. Deploy your portfolio!

Your contact form will then send all messages directly to `resham.deo1193@gmail.com` for free! 🎉
