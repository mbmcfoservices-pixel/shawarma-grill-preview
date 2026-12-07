SHORT CLIPS GO IN THIS FOLDER (optional).

Rules for clips:
  - 15 seconds or less. They play silently on a loop, so sound is not needed.
  - MP4 format.
  - Aim for under 5 MB each (GitHub's website accepts up to 25 MB per file).

How to make a clip small:
  - On the phone: trim it to 15 seconds in the Photos app, then share/export
    at the lowest quality offered (720p is plenty).
  - On a computer: HandBrake (free, handbrake.fr), preset "Fast 720p30".

Use simple file names with no spaces: grill.mp4, kitchen.mp4

Then add a line in content.js under "clips", for example:
  { src: "video/grill.mp4", label: "On the grill" },
