/**
 * Modern Calculator - Main Logic
 * Features: Basic arithmetic, keyboard support, history, dark/light theme
 */

class Calculator {
    constructor() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.waitingForOperand = false;
        this.history = [];

        this.initializeElements();
        this.bindEvents();
        this.loadTheme();
        this.loadHistory();
        this.updateDisplay();
    }

    initializeElements() {
        this.expressionDisplay = document.getElementById('expressionDisplay');
        this.resultDisplay = document.getElementById('resultDisplay');
        this.historyPanel = document.getElementById('historyPanel');
        this.historyList = document.getElementById('historyList');
        this.themeToggle = document.getElementById('themeToggle');
        this.clearHistoryBtn = document.getElementById('clearHistory');
    }

    bindEvents() {
        // Number and decimal buttons
        document.querySelectorAll('.btn.number').forEach(btn => {
            btn.addEventListener('click', () => this.inputNumber(btn.dataset.value));
        });

        // Operator buttons
        document.querySelectorAll('.btn.operator').forEach(btn => {
            btn.addEventListener('click', () => this.inputOperator(btn.dataset.action));
        });

        // Function buttons
        document.querySelectorAll('.btn.function').forEach(btn => {
            btn.addEventListener('click', () => this.inputFunction(btn.dataset.action));
        });

        // Equals button
        document.querySelector('.btn.equals').addEventListener('click', () => this.calculate());

        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Clear history
        this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());

        // History panel click outside to close
        document.addEventListener('click', (e) => {
            if (!this.historyPanel.contains(e.target) &&
                !e.target.closest('.result-display') &&
                !e.target.closest('.expression-display')) {
                this.historyPanel.classList.remove('visible');
            }
        });

        // Show history on display click
        this.resultDisplay.addEventListener('click', () => this.toggleHistory());
        this.expressionDisplay.addEventListener('click', () => this.toggleHistory());

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    // Theme Management
    loadTheme() {
        const savedTheme = localStorage.getItem('calculator-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('calculator-theme', newTheme);
    }

    // History Management
    loadHistory() {
        const savedHistory = localStorage.getItem('calculator-history');
        if (savedHistory) {
            try {
                this.history = JSON.parse(savedHistory);
                this.renderHistory();
            } catch (e) {
                this.history = [];
            }
        }
    }

    saveHistory() {
        localStorage.setItem('calculator-history', JSON.stringify(this.history));
    }

    addToHistory(expression, result) {
        const entry = {
            expression,
            result,
            timestamp: Date.now()
        };
        this.history.unshift(entry);
        if (this.history.length > 50) this.history.pop();
        this.saveHistory();
        this.renderHistory();
    }

    renderHistory() {
        this.historyList.innerHTML = this.history.map(item => `
            <div class="history-item" data-expression="${this.escapeHtml(item.expression)}" data-result="${this.escapeHtml(item.result)}">
                <span class="history-expression">${this.escapeHtml(item.expression)}</span>
                <span class="history-result">= ${this.escapeHtml(item.result)}</span>
            </div>
        `).join('');

        // Add click handlers to history items
        this.historyList.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                this.currentValue = item.dataset.result;
                this.previousValue = '';
                this.operator = null;
                this.waitingForOperand = true;
                this.updateDisplay();
                this.historyPanel.classList.remove('visible');
            });
        });
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.renderHistory();
    }

    toggleHistory() {
        this.historyPanel.classList.toggle('visible');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Input Handling
    inputNumber(num) {
        if (this.waitingForOperand) {
            this.currentValue = num === '.' ? '0.' : num;
            this.waitingForOperand = false;
        } else {
            if (num === '.' && this.currentValue.includes('.')) return;
            if (this.currentValue === '0' && num !== '.') {
                this.currentValue = num;
            } else {
                this.currentValue += num;
            }
        }
        this.updateDisplay();
    }

    inputOperator(nextOperator) {
        const inputValue = parseFloat(this.currentValue);

        if (this.operator && this.waitingForOperand) {
            this.operator = nextOperator;
            this.updateExpressionDisplay();
            return;
        }

        if (this.previousValue === '') {
            this.previousValue = this.currentValue;
        } else if (this.operator) {
            const result = this.performCalculation();
            this.currentValue = String(result);
            this.previousValue = this.currentValue;
        }

        this.waitingForOperand = true;
        this.operator = nextOperator;
        this.updateExpressionDisplay();
    }

    inputFunction(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;
            case 'percent':
                this.percent();
                break;
        }
    }

    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.waitingForOperand = false;
        this.updateDisplay();
    }

    delete() {
        if (this.waitingForOperand) return;
        if (this.currentValue.length === 1 || (this.currentValue.length === 2 && this.currentValue.startsWith('-'))) {
            this.currentValue = '0';
        } else {
            this.currentValue = this.currentValue.slice(0, -1);
        }
        this.updateDisplay();
    }

    percent() {
        const value = parseFloat(this.currentValue);
        if (!isNaN(value)) {
            this.currentValue = String(value / 100);
            this.updateDisplay();
        }
    }

    // Calculation
    performCalculation() {
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);

        if (isNaN(prev) || isNaN(current)) return current;

        let result;
        switch (this.operator) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                result = current !== 0 ? prev / current : 'Error';
                break;
            default:
                return current;
        }

        // Handle floating point precision
        if (typeof result === 'number') {
            result = Math.round(result * 1e10) / 1e10;
        }

        return result;
    }

    calculate() {
        if (!this.operator || this.waitingForOperand) return;

        const expression = `${this.formatNumber(this.previousValue)} ${this.getOperatorSymbol()} ${this.formatNumber(this.currentValue)}`;
        const result = this.performCalculation();

        if (result === 'Error') {
            this.currentValue = 'Error';
            this.updateDisplay();
            setTimeout(() => this.clear(), 1500);
            return;
        }

        this.addToHistory(expression, this.formatNumber(result));
        this.currentValue = String(result);
        this.previousValue = '';
        this.operator = null;
        this.waitingForOperand = true;
        this.updateDisplay();
    }

    getOperatorSymbol() {
        const symbols = {
            'add': '+',
            'subtract': '−',
            'multiply': '×',
            'divide': '÷'
        };
        return symbols[this.operator] || '';
    }

    formatNumber(num) {
        const n = parseFloat(num);
        if (isNaN(n)) return num;
        if (n === Math.floor(n) && Math.abs(n) < 1e10) return n.toString();
        return n.toLocaleString(undefined, { maximumFractionDigits: 10 });
    }

    // Display Updates
    updateDisplay() {
        this.resultDisplay.textContent = this.formatNumber(this.currentValue);
        this.updateExpressionDisplay();
    }

    updateExpressionDisplay() {
        if (this.operator && this.previousValue !== '') {
            this.expressionDisplay.textContent = `${this.formatNumber(this.previousValue)} ${this.getOperatorSymbol()}`;
        } else {
            this.expressionDisplay.textContent = '';
        }
    }

    // Keyboard Support
    handleKeyboard(e) {
        // Prevent default for calculator keys
        const calculatorKeys = ['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/','%','Enter','Escape','Backspace','Delete'];
        if (calculatorKeys.includes(e.key)) {
            e.preventDefault();
        }

        switch (e.key) {
            case '0': case '1': case '2': case '3': case '4':
            case '5': case '6': case '7': case '8': case '9':
                this.inputNumber(e.key);
                break;
            case '.':
                this.inputNumber('.');
                break;
            case '+':
                this.inputOperator('add');
                break;
            case '-':
                this.inputOperator('subtract');
                break;
            case '*':
                this.inputOperator('multiply');
                break;
            case '/':
                this.inputOperator('divide');
                break;
            case '%':
                this.percent();
                break;
            case 'Enter':
            case '=':
                this.calculate();
                break;
            case 'Escape':
                this.clear();
                break;
            case 'Backspace':
            case 'Delete':
                this.delete();
                break;
        }
    }
}

// Initialize calculator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});