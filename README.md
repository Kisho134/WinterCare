# WinterCare – Smart Winter Wellness Check-in

WinterCare is a responsive web prototype that helps families keep track of a loved one's daily wellness during colder weather. A person can save a care profile, record a daily status, add an optional note, and view whether today's check-in is complete. A trusted contact can be called from the dashboard when a phone number is saved.

## Problem
During colder days, families may worry about older relatives who live alone or are away from them. Missed communication can make it harder to know whether someone needs a follow-up.

## Solution
WinterCare provides a simple daily check-in interface with three statuses (Good, Unwell, Need Help), a trusted-contact profile, and a visible pending-check-in reminder.

## Features
- Responsive wellness dashboard
- Care profile and trusted contact details
- Daily wellness status and optional note
- Check-in history stored locally in the browser
- Pending check-in reminder shown when the dashboard is opened
- Tap-to-call trusted contact link

## AWS
The project is designed to be hosted as a static website on **Amazon S3**. S3 provides public website hosting for the HTML, CSS and JavaScript files. The current prototype stores demo data in browser `localStorage`; it does not claim to use DynamoDB, Lambda, SMS or automated background notifications.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add a care profile and test the three check-in statuses.

## Deploy to Amazon S3
1. Create an S3 bucket with a globally unique name.
2. Upload `index.html`, `styles.css`, and `app.js`.
3. In bucket Properties, enable Static website hosting and set `index.html` as the index document.
4. For a hackathon demo only, configure the bucket's website read access as required by the S3 static website hosting instructions. Do not upload real personal or medical information.
5. Open the S3 website endpoint and test the application.

## Demo flow
1. Introduce the problem and the target users.
2. Save a sample care profile using fictional information.
3. Select “I'm good” and save today's check-in.
4. Show the dashboard status update.
5. Change the status to “Not feeling well” and explain the follow-up prompt.
6. Show the trusted-contact call link.
7. Explain that Amazon S3 hosts the static application and browser localStorage stores this prototype's demo data.

## Limitations and safety
This is a prototype, not a medical device or emergency-response service. It does not send SMS, monitor people in the background, or contact emergency services automatically. Data stays in the current browser on the current device. Use fictional demo information only.

## Tools and acknowledgements
- HTML, CSS and JavaScript
- Amazon S3 (deployment/hosting)
- GitHub (source control)
- ChatGPT (AI-assisted planning and code drafting)
