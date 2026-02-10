class PomodoroTimer {
    constructor() {
        this.totalSeconds = 25 * 60; // 25 minutes in seconds
        this.remainingSeconds = this.totalSeconds;
        this.intervalId = null;
        this.isRunning = false;
        
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.startBtn = document.getElementById('startBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.statusElement = document.getElementById('status');
        
        this.init();
    }
    
    init() {
        this.updateDisplay();
        this.startBtn.addEventListener('click', () => this.toggleTimer());
        this.resetBtn.addEventListener('click', () => this.resetTimer());
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.remainingSeconds / 60);
        const seconds = this.remainingSeconds % 60;
        
        this.minutesElement.textContent = String(minutes).padStart(2, '0');
        this.secondsElement.textContent = String(seconds).padStart(2, '0');
    }
    
    toggleTimer() {
        if (this.isRunning) {
            this.pauseTimer();
        } else {
            this.startTimer();
        }
    }
    
    startTimer() {
        if (this.remainingSeconds === 0) {
            this.resetTimer();
            return;
        }
        
        this.isRunning = true;
        this.startBtn.textContent = 'Pause';
        this.startBtn.classList.add('paused');
        this.statusElement.textContent = 'Running';
        this.statusElement.classList.add('active');
        
        this.intervalId = setInterval(() => {
            this.remainingSeconds--;
            this.updateDisplay();
            
            if (this.remainingSeconds <= 0) {
                this.completeTimer();
            }
        }, 1000);
    }
    
    pauseTimer() {
        this.isRunning = false;
        this.startBtn.textContent = 'Start';
        this.startBtn.classList.remove('paused');
        this.statusElement.textContent = 'Paused';
        this.statusElement.classList.remove('active');
        
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
    
    resetTimer() {
        this.pauseTimer();
        this.remainingSeconds = this.totalSeconds;
        this.updateDisplay();
        this.statusElement.textContent = '';
        this.statusElement.classList.remove('active');
    }
    
    completeTimer() {
        this.pauseTimer();
        this.statusElement.textContent = 'Time\'s Up!';
        this.statusElement.classList.add('active');
        
        // Optional: Play a sound or show notification
        // You can add audio notification here if needed
    }
}

// Initialize the timer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PomodoroTimer();
});
