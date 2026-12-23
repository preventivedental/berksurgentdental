(function () {
  // Single source of truth for site-wide office settings.
  // Edit this file to update hours across:
  // - index.html status + hero hours + hours table + footer hours
  // - index.html structured data (JSON-LD) hours
  // - all feeder page smart CTA open/closed messaging
  //
  // Hours format:
  // - 24-hour clock [openHour, closeHour]
  // - Use null for closed days
  // Example: 8am-5pm => [8, 17]
  // Example: closed => null
  //
  // closeSoonMinutes:
  // - Number of minutes before close to show "closing soon"
  // - Example: 60 means final hour of the day
  //
  // announcement:
  // - Leave blank "" to hide announcement everywhere it is used
  // - Use \n in the text to start a new line
  //
  // Status message templates:
  // - Use {time} for closing time and {next} for next opening window
  // - These are used by index and feeder pages
  window.BUD_SITE_CONFIG = {
    hours: {
      sun: [8, 16],
      mon: null,
      tue: null,
      wed: null,
      thu: null,
      fri: null,
      sat: null
    },
    closeSoonMinutes: 60,
    openSoonMinutes: 30,
    announcement: "🎄 Merry Christmas and Happy Holidays! 🎄\nWe're taking a short break and will be closed\nThursday, Dec 24 through Saturday, Dec 26.\n✨ Back Sunday, Dec 27 at 8:00 AM ✨\nThank you for your patience. See you soon!",
    statusOpen: "Open now until {time}",
    statusSoon: "Closing soon at {time}",
    statusOpeningSoon: "Opening soon at {time}",
    statusClosed: "Closed now - opens {next}",
    statusClosedNoNext: "Closed now"
  };
})();
