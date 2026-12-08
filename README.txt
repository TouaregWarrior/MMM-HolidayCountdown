MMM-HolidayCountdown v2.0 - TouaregWarrior
Replace the JS and CSS in ~/MagicMirror/modules/MMM-HolidayCountdown/ and run pm2 restart mm.
Existing config works unchanged. Optional settings (inside module config):
maxTrips: 4,
hideWhenEmpty: false,
emptyMessage: "No upcoming trips",
enableCountdownColors: false,
mediumDays: 14,
soonDays: 7,
mediumColor: "orange",
soonColor: "green",
Dates must be YYYY-MM-DD. Countdown uses browser local calendar dates, not elapsed hours.
include_today retains its original inclusive counting behavior. With it false, departure day says Today.
Colors use days until departure, independent of inclusive counting.
