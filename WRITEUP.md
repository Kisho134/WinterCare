# WinterCare – Smart Winter Wellness & Emergency Check-in

## Problem
During winter and colder weather, families may worry about elderly relatives who live alone or stay far away. A missed daily check-in can leave family members unsure whether a follow-up is needed.

## What we built
WinterCare is a responsive web prototype for daily wellness check-ins. Users can create a care profile, add a trusted contact, select a wellness status (Good, Unwell, or Need Help), and save an optional note. The dashboard displays today's status and shows a pending-check-in reminder when no check-in has been recorded for the day. A saved phone number is presented as a tap-to-call trusted-contact option.

## AWS usage
The static web application is hosted using Amazon S3 static website hosting. S3 stores and serves the HTML, CSS and JavaScript assets to visitors. The prototype uses browser localStorage for demo records; it does not claim to use AWS database or notification services.

## Impact
The project aims to make simple daily communication easier for families during colder weather. It provides a clear place to record a wellness update and a trusted contact to call for follow-up.

## Future improvements
- Amazon Cognito authentication for family accounts
- Amazon DynamoDB for secure cloud-based check-in records
- AWS Lambda and Amazon SNS for opt-in reminders
- Role-based access and consent controls

## AI tools and credits
ChatGPT was used for planning and AI-assisted code drafting. All project functionality should be tested and understood by the submitting participant before submission.

## Limitations
This prototype is not a medical device or emergency-response service. It does not send SMS or monitor users in the background. Demo data remains in the browser where it was entered. Use fictional information only.
