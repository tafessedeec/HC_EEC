# Porchet & Van Beers Field K: Enumerator Data Portal

Chrome blocks GPS when the app is opened as a file on the phone, so it must be opened from an **https://** link.

## Put the app online (GitHub Pages, free)
1. Unzip the package.
2. Sign in at github.com and create a new **public** repository, for example `porchet-app`.
3. Choose **Add file → Upload files**, upload `index.html`, `sw.js` and `README.md`, then commit.
4. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After a few minutes, open `https://YOUR-USERNAME.github.io/porchet-app/` in Chrome and tap **Allow** for location.

## Before going to the field
- Open the link once on each phone with internet. Then turn on airplane mode and reopen it to confirm it works offline.
- Test the GPS outdoors.
- Export any saved sites from the old file version first. They will not appear in the online version.
- The app’s code will be public. Sites saved in the app stay on the phone unless you send them.

## GPS
- Latitude, longitude, altitude, easting and northing are locked and only filled by the GPS button. Use the External GPS device box to type readings from another device.
- Land cover from Sentinel-2 fills automatically after a GPS fix with internet. Type the field observation in the Land use / cover box.
- GPS starts automatically when the app opens with no coordinates, or when you start a new blank site. Tap **📍 GPS** to retry.
- If permission was denied, tap the icon beside the address bar and allow Location. Also check that phone location is on.
- If altitude stays empty, the phone did not supply it. Enter it manually.

## Readings
- Choose one **Measurement method** per site from the list (Porchet is the default; Van Beers where a water table is present). Only the selected method is submitted.
- Choose one **Measurement method** per site from the list (Porchet is the default; Van Beers where a water table is present). Only the selected method is submitted.
- Choose one **Measurement method** per site from the list (Porchet is the default; Van Beers where a water table is present). Only the selected method is submitted.
- **Porchet:** enter the water height h (cm) measured from the hole bottom. It should decrease with time.
- **Van Beers:** enter the depth to water (cm). It should decrease as the water rises.
- All enumerators must use this version, so depth and height readings are not mixed.

## Combining files from several enumerators (supervisor)
1. Collect the Excel files the enumerators send. A site file, or an all-sites file from one enumerator, both work. Files from different enumerators and from the same enumerator's different sites can be mixed.
2. Open the app, tap **Saved sites**, and under **Supervisor: combine submitted Excel files** select all the received files.
3. Tap **Download Master Excel**. It lists every site with its enumerator.
- Files made by older app versions can't be read. A site sent twice by the same enumerator keeps only the latest save.
- Keep the app's Excel files as sent: the hidden `_data` sheet is what makes merging work.

## Project access, profile ID and submission to the supervisor's server
- **config.js** holds the project settings: the server address (`serverUrl`), country code, region code(s) and project code. Edit this file on GitHub, not `index.html`.
- **Profile ID** is built as `COUNTRY-REGION-PROJECT_` plus the 4-digit number the enumerator types, for example `ET-AA-HC_0001`.
- **Access code:** when `serverUrl` is set, the app stays locked until the enumerator enters a code from the supervisor. The enumerator name then comes from the code and cannot be edited. The supervisor can withdraw a code, and the app locks the next time the phone is online. Offline work continues for `graceDays` days.
- **Submit to project server** sends the site Excel and a summary row to the supervisor's Google Drive and Sheet. If the phone is offline, the submission waits and is sent when it reconnects. See `Project_Server_SETUP.md` for the one-time server set-up.

## Live monitoring and consent
While the app is open and online, it sends the phone's position, battery level and current profile to the supervisor's live monitor about once a minute. This is stated on the lock screen. A phone that is locked or has the app closed cannot report. The app also sends the SoilGrids layers with every submission, and the server adds climate and agro-ecological zone data, summary charts and a field report.

## Downloads, times and Google Maps
- When `serverUrl` is set, enumerators cannot download Excel or CSV files: only Save and **Submit to project server** are available. Supervisor codes keep the download buttons.
- **Time started** and **Time ended** are recorded automatically from the first and the last reading.
- After a GPS fix a link opens the point in Google Maps.

## Replicates, zones and command area
- Under the replicate tabs type the names of the three data enumerators (Rep 1, Rep 2, Rep 3).
- The Traditional AEZ and the MoA agro-ecological zone (18 major zones) are selected automatically after the GPS fix (the MoA zone needs internet); check them and change them if needed.
- The region code in the Profile ID is a drop-down with region names.
- Submission is only through Submit to project server. Enumerators cannot download, print or share data; supervisors keep the Excel and CSV downloads.
- With a Supervisor code the card Command area boundary appears at the bottom of the page: upload KML, KMZ, GeoJSON, Shapefile zip, CSV or GLB.
