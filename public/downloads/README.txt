Place the signed Levee Android build in this folder as:

  levee.apk

The /download page checks for this file at request time. If it is absent and
NEXT_PUBLIC_APK_URL is not set, the page shows a clear notice instead of
serving a placeholder or a broken file.
