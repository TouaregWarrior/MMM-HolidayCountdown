/* MagicMirror² - MMM-HolidayCountdown
 * By TouaregWarrior - ISC Licensed.
 * Version 2.1.0
 */
Module.register("MMM-HolidayCountdown", {
    defaults: {
        width: "450px",
        include_today: false,
        trips: [],
        updateInterval: 900000,
        maxTrips: 4,
        hideWhenEmpty: false,
        emptyMessage: "No upcoming trips",
        enableCountdownColors: false,
        mediumDays: 14,
        soonDays: 7,
        mediumColor: "orange",
        soonColor: "green"
    },
    getStyles() {
        return ["MMM-HolidayCountdown.css", "https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@300&display=swap"];
    },
    start() {
        this.prepareTrips();
        this.scheduleRefresh();
    },
    prepareTrips() {
        this.validTrips = [];
        if (!Array.isArray(this.config.trips)) {
            Log.warn("[MMM-HolidayCountdown] trips must be an array");
            return;
        }
        this.config.trips.forEach((trip, index) => {
            const day = trip && this.parseDate(trip.date);
            if (!trip || typeof trip.destination !== "string" || !trip.destination.trim() || !Number.isFinite(day)) {
                Log.warn(`[MMM-HolidayCountdown] Ignoring invalid trip at index ${index}`);
                return;
            }
            this.validTrips.push({ destination: trip.destination, day });
        });
        this.validTrips.sort((a, b) => a.day - b.day);
    },
    parseDate(value) {
        if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
        const date = new Date(value + "T00:00:00Z");
        if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return NaN;
        return date.getTime() / 86400000;
    },
    todayDay(now = new Date()) {
        return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    },
    upcoming(now = new Date()) {
        const today = this.todayDay(now);
        const limit = Number(this.config.maxTrips);
        return this.validTrips.filter(trip => trip.day >= today).slice(0, Number.isInteger(limit) && limit > 0 ? limit : 4);
    },
    scheduleRefresh() {
        clearTimeout(this.refreshTimer);
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        const interval = Number(this.config.updateInterval);
        const delay = Number.isFinite(interval) && interval >= 1000 ? interval : 900000;
        this.refreshTimer = setTimeout(() => {
            this.refresh();
            this.scheduleRefresh();
        }, Math.min(delay, midnight - now + 100, 2147483647));
    },
    refresh() {
        if (this.config.hideWhenEmpty && !this.upcoming().length) this.hide(0);
        else { this.show(0); this.updateDom(); }
    },
    notificationReceived(notification) {
        if (notification === "DOM_OBJECTS_CREATED") this.refresh();
    },
    getDom() {
        const wrapper = document.createElement("div");
        const raw = String(this.config.width ?? "").trim();
        const pixels = parseFloat(raw);
        const width = /^\d+(?:\.\d+)?(?:px)?$/i.test(raw) && Number.isFinite(pixels) && pixels > 0
            ? pixels + "px" : this.defaults.width;
        const applyWidth = host => {
            if (host) Object.assign(host.style, { width, maxWidth: "100%" });
        };
        applyWidth(wrapper);
        applyWidth(document.getElementById(this.identifier));
        requestAnimationFrame(() => applyWidth(wrapper.closest(".module")));
        wrapper.className = "holiday-countdown";
        const now = new Date();
        const today = this.todayDay(now);
        const trips = this.upcoming(now);
        if (!trips.length && !this.config.hideWhenEmpty) {
            const message = document.createElement("div");
            message.className = "empty-message";
            message.textContent = String(this.config.emptyMessage ?? "No upcoming trips");
            wrapper.appendChild(message);
        }
        trips.forEach(trip => {
            const row = document.createElement("div");
            row.className = "trip";
            const destination = document.createElement("div");
            destination.className = "destination";
            destination.textContent = trip.destination;
            const days = document.createElement("div");
            days.className = "days";
            const remaining = trip.day - today;
            const count = remaining + Number(this.config.include_today === true);
            days.textContent = remaining === 0 && !this.config.include_today ? "Today" : `${count} ${count === 1 ? "day" : "days"}`;
            if (this.config.enableCountdownColors) {
                const soon = Number(this.config.soonDays), medium = Number(this.config.mediumDays);
                if (Number.isFinite(soon) && remaining <= soon) days.style.color = this.config.soonColor;
                else if (Number.isFinite(medium) && remaining <= medium) days.style.color = this.config.mediumColor;
            }
            row.appendChild(destination);
            row.appendChild(days);
            wrapper.appendChild(row);
        });
        return wrapper;
    }
});
