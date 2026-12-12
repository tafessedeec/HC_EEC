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
- **Porchet:** enter the water height h (cm) measured from the hole bottom. It should decrease with time.
- **Van Beers:** enter the depth to water (cm). It should decrease as the water rises.
- All enumerators must use this version, so depth and height readings are not mixed.
