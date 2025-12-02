# 🚀 Quick Start Guide - DhiMind Website

**Get your website live in 15 minutes!**

---

## Step 1: Get Web3Forms Access Key (2 minutes)

1. Go to https://web3forms.com
2. Enter your email: `hello@dhimindtech.com`
3. Click "Get Access Key"
4. Check your email and copy the access key

## Step 2: Add Access Key to Website (1 minute)

1. Open `index.html`
2. Find line 922 (search for `YOUR_ACCESS_KEY_HERE`)
3. Replace with your actual access key:
   ```html
   <input type="hidden" name="access_key" value="your-actual-key-here">
   ```
4. Save the file

## Step 3: Create OG Image (3 minutes)

1. Open `og-image-generator.html` in your browser
2. Take a screenshot of the blue box (1200x630px)
   - **Mac:** Cmd + Shift + 4, then Space, then click the box
   - **Windows:** Use Snipping Tool
3. Save as `og-image.png`
4. Put it in the DhiMind folder (same location as index.html)

## Step 4: Deploy to Netlify (5 minutes)

### Option A: Drag & Drop (Easiest!)

1. Go to https://app.netlify.com/drop
2. Drag your entire `DhiMind` folder onto the page
3. Wait ~30 seconds
4. **Your site is live!** 🎉

### Option B: GitHub Deploy (Recommended)

1. **Create GitHub repo:**
   ```bash
   cd /home/mtomar/DhiMind
   git init
   git add .
   git commit -m "Initial commit: DhiMind website"
   ```

2. **Push to GitHub:**
   - Create new repo on GitHub
   - Follow instructions to push code

3. **Deploy on Netlify:**
   - Go to https://app.netlify.com/start
   - Click "Import from Git"
   - Select your repo
   - Click "Deploy"

## Step 5: Add Your Domain (4 minutes)

1. In Netlify, go to: **Site Settings → Domain Management**
2. Click "Add custom domain"
3. Enter: `dhimindtech.com`
4. Update DNS at your domain registrar:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5

   Type: CNAME
   Name: www
   Value: [your-site-name].netlify.app
   ```
5. Wait 24 hours for DNS propagation
6. SSL automatically activates!

---

## ✅ You're Done!

Your website is now:
- ✅ Live on the internet
- ✅ Form working and receiving emails
- ✅ SSL/HTTPS enabled
- ✅ Optimized for search engines
- ✅ Mobile responsive

---

## 🧪 Test Everything

1. Visit your live URL
2. Test the contact form
3. Check on mobile phone
4. Share on social media (verify OG image appears)

---

## 📋 Post-Launch Checklist

- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Set up Google Analytics (optional)
- [ ] Share on social media
- [ ] Monitor form submissions

---

## 🆘 Need Help?

**Common Issues:**

**Form not sending?**
- Check you added the correct access key
- Check browser console (F12) for errors
- Verify email in Web3Forms dashboard

**Domain not working?**
- DNS changes take 24-48 hours
- Check DNS propagation: https://www.whatsmydns.net/
- Verify DNS records are correct

**Image not showing on social media?**
- Make sure `og-image.png` is uploaded
- Test with Facebook Debugger: https://developers.facebook.com/tools/debug/
- Clear social media cache

---

## 📚 Full Documentation

- **Form Setup:** See `FORM_SETUP_GUIDE.md`
- **Deployment:** See `DEPLOYMENT_GUIDE.md`
- **Project Info:** See `README.md`

---

**Questions?** Email hello@dhimindtech.com

**Good luck with your launch! 🚀**
