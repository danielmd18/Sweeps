// Prototype only. Hours are placeholders, matching contact.html.
(function () {
  // Opening hours by weekday (0 = Sunday), in the shop's local time.
  var hours = {
    0: null,
    1: [9, 17.5], 2: [9, 17.5], 3: [9, 17.5], 4: [9, 17.5], 5: [9, 17.5],
    6: [9, 14]
  };
  var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function formatHour(h) {
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    var suffix = hh >= 12 ? "PM" : "AM";
    var twelve = hh % 12 === 0 ? 12 : hh % 12;
    return twelve + (mm ? ":" + String(mm).padStart(2, "0") : "") + " " + suffix;
  }

  // Current time in Hastings, MI, regardless of the visitor's timezone.
  function shopNow() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Detroit", weekday: "short", hour: "numeric", minute: "numeric", hour12: false
    }).formatToParts(new Date());
    var get = function (type) { return parts.find(function (p) { return p.type === type; }).value; };
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day: day, time: (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60 };
  }

  function status() {
    var now = shopNow();
    var today = hours[now.day];
    if (today && now.time >= today[0] && now.time < today[1]) {
      return { open: true, text: "Open now · closes " + formatHour(today[1]) };
    }
    if (today && now.time < today[0]) {
      return { open: false, text: "Closed · opens today at " + formatHour(today[0]) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (hours[d]) {
        return { open: false, text: "Closed · opens " + (i === 1 ? "tomorrow" : dayNames[d]) + " at " + formatHour(hours[d][0]) };
      }
    }
    return { open: false, text: "Closed" };
  }

  var s = status();
  document.querySelectorAll("[data-open-status]").forEach(function (el) {
    el.textContent = s.text;
    el.classList.add(s.open ? "is-open" : "is-closed");
  });
})();
