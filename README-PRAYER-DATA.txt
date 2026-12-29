SALATI / PRAYER – MONTHLY TIMETABLE UPDATES

The app now checks prayer-data.json in the same GitHub Pages folder whenever it starts and is online. The starter file is intentionally empty so it will not overwrite any timetable already saved on your users’ phones.

How to publish a month:
1. In the app, open Settings and use Export JSON (the admin tools appear after tapping the Settings heading five times).
2. Open the exported JSON file. Copy the contents of its top-level "data" object (not the "set" settings).
3. Open prayer-data.json in your GitHub repository. Under its top-level "data" object, add or replace the required month, then commit the file.
4. Use a month key in YYYY-M format, for example "2027-1" or "2027-10".
5. Each day is a key from "1" to "31" and its value must be an array of exactly 11 time strings in HH:MM format, in this order:
   Fajr S, Fajr Iqama, Sunrise, Dhuhr S, Dhuhr Iqama, Asr S, Asr Iqama, Maghrib S, Maghrib Iqama, Isha S, Isha Iqama.

Example:
{
  "data": {
    "2027-1": {
      "1": ["06:00", "07:00", "08:00", "12:10", "13:00", "14:00", "15:00", "16:00", "16:05", "18:00", "19:00"]
    }
  }
}

When the app is online, the published remote day entries take precedence for matching months. If the JSON cannot be reached, the app continues using its locally saved timetable. The existing manual Upload / Import features are retained.

Website code and timetable updates do not require a new APK when the installed app opens this GitHub Pages website. A device must connect to the internet to receive the remote update.
