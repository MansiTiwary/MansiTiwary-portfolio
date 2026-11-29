# Contact delivery with EmailJS

The contact form sends one request through the official EmailJS browser SDK. The direct email and footer links open the visitor's email application.

## Dashboard setup

1. Open service `service_1ga5tug` in EmailJS and confirm its Gmail connection.
2. In template `template_rbrzow2`, set **To Email** to **mansikumari117@gmail.com**, **Reply-To** to `{{email}}`, and the subject to `{{title}}`. Include `{{name}}`, `{{email}}`, `{{message}}` and `{{time}}` in the message.
3. In that primary template's **Auto-Reply** settings, select `template_9t7ri3f`, save, and reopen the settings to verify the selection. Set the reply template's **To Email** to `{{email}}`. Keep the acknowledgment linked here so each submission produces one acknowledgment.
4. In EmailJS account security settings, restrict allowed origins to your production origin and the specific local or preview origins you use for testing. For optional reCAPTCHA v2 checkbox protection, enable it in the primary template, configure the secret in EmailJS, and set only the public site key as `VITE_RECAPTCHA_SITE_KEY` in the build environment.

## Acknowledgment template

**Subject** — Thank you for connecting with me!

Hi {{name}},

Thank you for visiting my portfolio and taking the time to connect with me.

Your message has been received successfully. I appreciate your interest in my work, projects and professional journey.

I will review your message and get back to you as soon as possible.

Looking forward to connecting with you!

Best regards,  
Mansi Tiwary  
AI & Data Science | Software Development | SAP ABAP Backend Development

## Manual delivery test

From an allowed deployment, submit one uniquely titled message using a visitor inbox you control. Confirm one primary request in EmailJS history, check the recipient Gmail inbox and spam folder, and confirm Reply targets the visitor. In the visitor inbox, confirm exactly one acknowledgment with the expected subject, greeting and signature. A successful API response confirms acceptance only.
