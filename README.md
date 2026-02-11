# Jenkins Login Redirect

A lightweight Chrome extension that catches expired-session 404 pages on Jenkins and bounces you to the login screen automatically.

## The Problem

When your Jenkins session expires, navigating to any job URL (e.g. `https://jenkins.it-quickencs.com/job/some-job/`) returns a Jetty 404 page instead of prompting you to log in. You then have to manually navigate to the login page and find your way back to the job you wanted.

## What This Extension Does

It detects the Jetty/Stapler 404 error page on `jenkins.it-quickencs.com` and immediately redirects you to the Jenkins login endpoint. The original URL is passed along in the `from` parameter so that after you authenticate, Jenkins sends you right back to the page you were trying to reach.

## Installation

1. Clone this repo
2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select this folder

## How It Works

A content script runs on all `jenkins.it-quickencs.com` pages. If the page title contains "404" and the body matches the Jetty/Stapler error signature, the extension redirects to:

```
https://jenkins.it-quickencs.com/securityRealm/commenceLogin?from=<original-path>
```
