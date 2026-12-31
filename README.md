# WithU Clinic website (demo)

A preview of the public website for WithU Clinic, a neighbourhood clinic in Kolkata: how a visit works, doctors, test prices, common questions and booking. No build step.

Live: https://arinpathakk.github.io/withu-website/ (switch it on under **Settings → Pages**, branch **main**, folder **/ (root)**)

## How it connects to the app

A booking made here appears in the [WithU app](https://arinpathakk.github.io/withu-app/) under **Reception, Online**. Both have to be opened in the same browser, because nothing is sent to a server.

## Before real patients use it

- Doctors and test prices are samples. The address, hours, phone and licence number are missing.
- Bookings from a patient's own phone need the clinic's server to reach reception.
- The privacy page is a draft and needs a lawyer to read it.
- Search engines are told not to list the site. Remove the `robots` line in `index.html` at launch.
