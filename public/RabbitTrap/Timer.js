 // Timer.js
export class Timer {
    constructor() {
        this.stopwatchInterval = null;
        this.elapsedTime = 0;
    }

    startStopwatch() {
        const startTime = Date.now() - this.elapsedTime;

        this.stopwatchInterval = setInterval(() => {
            this.elapsedTime = Date.now() - startTime;
            document.getElementById('stopwatch').textContent = this.formatTime(this.elapsedTime);
        }, 1000);
    }

    stopStopwatch() {
        clearInterval(this.stopwatchInterval);
    }

    resetStopwatch() {
        clearInterval(this.stopwatchInterval);
        this.elapsedTime = 0;
        document.getElementById('stopwatch').textContent = this.formatTime(this.elapsedTime);
    }

    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
    }

    pad(number) {
        return number.toString().padStart(2, '0');
    }
}
