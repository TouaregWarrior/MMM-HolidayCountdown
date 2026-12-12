# MMM-HolidayCountdown

A [MagicMirror²](https://magicmirror.builders/) module by TouaregWarrior that shows how many days you have left until each holiday.

## Example

![Holiday countdown with optional colours](MMM-HolidayCountdown.png)

## Features

- Lists the nearest departures first and removes past trips at local midnight.
- Keeps countdowns right-aligned when long destination names wrap.
- Optionally highlights approaching holidays or hides the module between trips.

## Requirements

A working MagicMirror² installation. No API key or extra runtime packages are required. The module requests Roboto Condensed from Google Fonts and falls back to sans-serif if unavailable.

## Installation

```sh
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-HolidayCountdown
```

Add your trips to config.js and restart MagicMirror².

## Updating

```sh
cd ~/MagicMirror/modules/MMM-HolidayCountdown
git pull
```

Restart MagicMirror². If your PM2 process is called MagicMirror, run `pm2 restart MagicMirror`.

## Configuration

Add the entry to the existing modules array in `config/config.js`. Replace the example date with your departure date.

```js
modules: [
    {
        module: "MMM-HolidayCountdown",
        position: "top_left",
        header: "Holidays",
        config: {
            trips: [{ destination: "Tunisia", date: "2027-06-12" }]
        }
    }
]
```

## Configuration Options

| Option | Default | Description |
|---|---|---|
| width | "450px" | Width including the header. Accepts positive pixel values such as 400 or "400px", capped at the available space. |
| trips | [] | Each trip needs a destination and a valid YYYY-MM-DD date. Invalid entries are skipped. |
| include_today | false | Adds one to each count. Departure day reads “1 day” instead of “Today”. |
| updateInterval | 900000 | Refresh interval in milliseconds, minimum 1000. Also refreshes at local midnight. |
| maxTrips | 4 | Maximum number of departures to show. Use a positive integer. |
| hideWhenEmpty | false | Hide the entire module when no trips remain. |
| emptyMessage | "No upcoming trips" | Message when the list is empty and visible. |
| enableCountdownColors | false | Colour the counts using the thresholds below. |
| mediumDays | 14 | Days remaining at which the medium colour starts. |
| soonDays | 7 | Days remaining at which the soon colour takes priority. |
| mediumColor | "orange" | CSS colour for approaching trips. |
| soonColor | "green" | CSS colour for imminent trips. |

Both thresholds include the specified day and use actual days remaining, even when include_today is enabled.

### Full Configuration Example

```js
{
    module: "MMM-HolidayCountdown",
    position: "top_left",
    header: "Holidays",
    config: {
        width: "450px",
        trips: [
            { destination: "Reighton Sands", date: "2027-04-16" },
            { destination: "Tunisia", date: "2027-06-12" }
        ],
        include_today: false,
        updateInterval: 900000,
        maxTrips: 4,
        hideWhenEmpty: false,
        emptyMessage: "No upcoming trips",
        enableCountdownColors: false,
        mediumDays: 14,
        soonDays: 7,
        mediumColor: "orange",
        soonColor: "green"
    }
},
```

## Notifications

The module listens for `DOM_OBJECTS_CREATED` to set initial visibility. It sends no notifications.

## Development

Run `npm ci` followed by `npm run lint` in the module directory. Use `npm run lint:fix` to apply automatic fixes.

## Support

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)

## License

[ISC](LICENSE)

## Changelog

[Release history](CHANGELOG.md)
