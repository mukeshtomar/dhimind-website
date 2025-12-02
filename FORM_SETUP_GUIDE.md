# Form Backend Setup Guide

Your contact form is now configured to work with **Web3Forms** - a free, privacy-friendly form backend service.

## Quick Setup (5 minutes)

### Step 1: Get Your Access Key

1. Visit [https://web3forms.com](https://web3forms.com)
2. Enter your email address (hello@dhimindtech.com)
3. Click "Get Access Key"
4. Check your email for the access key

### Step 2: Add Your Access Key

Open `dhimind-website.html` and find line 922:

```html
<input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE">
```

Replace `YOUR_ACCESS_KEY_HERE` with your actual access key from the email.

### Step 3: Test It!

1. Open your website in a browser
2. Fill out the contact form
3. Submit it
4. Check your email - you should receive the form submission!

**That's it!** Your form is now live and working.

---

## Features Included

✅ **Spam Protection** - Honeypot field prevents bot submissions
✅ **Email Notifications** - Get instant emails when someone submits
✅ **No Database Required** - All data sent directly to your email
✅ **Privacy-Friendly** - GDPR compliant, no data stored
✅ **Free Forever** - 250 submissions/month on free plan

---

## Alternative Options

### Option B: Formspree (Popular Alternative)

1. Visit [https://formspree.io](https://formspree.io)
2. Sign up for free account
3. Create a new form
4. Replace the form action in your HTML:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Pros:**
- More features (file uploads, integrations)
- Dashboard to view submissions

**Cons:**
- Requires account signup
- 50 submissions/month on free tier

### Option C: Netlify Forms (If deploying to Netlify)

1. Add `netlify` attribute to your form:

```html
<form name="contact" method="POST" netlify>
```

2. Deploy to Netlify
3. Forms automatically work!

**Pros:**
- No setup required if using Netlify
- View submissions in Netlify dashboard
- 100 submissions/month free

**Cons:**
- Only works with Netlify hosting

---

## Customization Options

### Change Email Subject

Edit line 923 in `dhimind-website.html`:

```html
<input type="hidden" name="subject" value="New Contact Form Submission from DhiMind Website">
```

### Add Auto-Reply

Add this hidden field to send automatic confirmation emails:

```html
<input type="hidden" name="autoresponse" value="Thank you for contacting DhiMind! We'll get back to you within 24 hours.">
```

### Redirect After Submission

Add this to redirect users to a thank-you page:

```html
<input type="hidden" name="redirect" value="https://dhimindtech.com/thank-you.html">
```

---

## Troubleshooting

**Form not sending?**
- Check that you replaced YOUR_ACCESS_KEY_HERE with your actual key
- Check browser console for errors (F12)
- Verify your email is correct in Web3Forms

**Not receiving emails?**
- Check spam folder
- Verify email address in Web3Forms dashboard
- Try a different email address

**Getting spam submissions?**
- Web3Forms has built-in spam protection
- Consider adding reCAPTCHA (Web3Forms supports it)

---

## Support

- **Web3Forms Docs:** https://docs.web3forms.com
- **Formspree Docs:** https://help.formspree.io
- **Netlify Forms Docs:** https://docs.netlify.com/forms/setup/
