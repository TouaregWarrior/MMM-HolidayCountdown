# MMM-HolidayCountdown

A [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) module by TouaregWarrior that displays the number of days until your upcoming holidays and trips. Add as many trips as you like and the module will display the next four, automatically replacing past trips with the next upcoming ones.

## Example

![Screenshot](MMM-HolidayCountdown.png)

## Features

- Countdown in days to upcoming holidays and trips.
- Configure as many trips as you like.
- Automatically display the four soonest trips.
- Automatically remove past trips from the display.
- Optionally include the current day in the countdown.
- Configurable display header.

## Requirements

- A working MagicMirror² installation.

## Installation

Run the following commands to install the module:

```shell
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-HolidayCountdown.git
```

Add the configuration below and restart MagicMirror².

## Updating

Run the following commands to update the module:

```shell
cd ~/MagicMirror/modules/MMM-HolidayCountdown
git pull
```

Restart MagicMirror².

## Configuration

To use this module, add the following configuration block to the modules array in the `config/config.js` file:

```js
{
  module: "MMM-HolidayCountdown",
  position: "top_right",
  config: {
    trips: [
      { destination: "Amsterdam", date: "2027-06-12" }
    ]
  }
},
```

Add further entries to the `trips` array for each planned holiday. Dates should use the `YYYY-MM-DD` format. Only the four soonest trips are displayed, regardless of how many are configured.

## Configuration Options

| Option | Description | Default |
| --- | --- | --- |
| `trips` | Required array of trips, each containing a `destination` and `date`. | Required |
| `header` | Text to display as the module header. | Not specified |
| `include_today` | Set to `true` to include the current day in the countdown, adding one day to the normal count. | `false` (default behaviour) |

### Trip fields

| Field | Description |
| --- | --- |
| `destination` | Name of the holiday destination or trip. |
| `date` | Trip date in `YYYY-MM-DD` format. |

### Full Configuration Example

```js
{
  module: "MMM-HolidayCountdown",
  position: "top_right",
  config: {
    header: "Holiday Countdown",
    include_today: true,
    trips: [
      { destination: "Amsterdam", date: "2027-06-12" },
      { destination: "Reighton Sands", date: "2027-07-23" },
      { destination: "Tunisia", date: "2027-09-10" },
      { destination: "Seahouses", date: "2027-10-15" }
    ]
  }
},
```

Replace the example destinations and dates with your own trips.

## Troubleshooting

| Issue | Suggested action |
| --- | --- |
| Module does not appear | Check the module directory name and configuration syntax, then restart MagicMirror². |
| A trip is missing | Check that its date has not passed and that it is among the four soonest configured trips. |
| Countdown differs by one day | Check the `include_today` setting. |
| Changes do not appear | Save `config/config.js` and restart MagicMirror². |

## Project Information

Visit the [GitHub repository](https://github.com/TouaregWarrior/MMM-HolidayCountdown) for project files, updates and issue reporting.

## Support Development

If you find this module useful, please consider buying me a coffee to support its continued development.

All my MagicMirror modules are developed and maintained in my spare time. Your support is greatly appreciated.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/touaregwarrior)
