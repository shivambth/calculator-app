# Modern Calculator

A clean, responsive calculator application built with vanilla HTML, CSS, and JavaScript. Features basic arithmetic operations, calculation history, keyboard support, and dark/light theme.

## Features

- **Basic Arithmetic**: Addition, subtraction, multiplication, division
- **Percentage Calculations**: Quick percentage operations
- **Calculation History**: View and reuse past calculations (stored in localStorage)
- **Keyboard Support**: Full keyboard input for numbers, operators, and functions
- **Dark/Light Theme**: Toggle between themes with persistence
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Division by zero protection with auto-reset

## Technologies Used

- HTML5
- CSS3 (CSS Variables for theming)
- Vanilla JavaScript (ES6+)
- localStorage for data persistence

## How to Run

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. No build step or dependencies required

## Project Structure

```
calculator-app/
├── index.html      # Main HTML structure
├── styles.css      # Styling with CSS variables for theming
├── script.js       # Calculator logic and event handling
└── README.md       # This file
```

## What I Learned

- **State Management**: Managing calculator state (current value, previous value, operator, waiting for operand)
- **Event Handling**: Mouse, touch, and keyboard events
- **localStorage API**: Persisting user preferences and history
- **CSS Variables**: Implementing theme switching without CSS frameworks
- **Floating Point Precision**: Handling JavaScript floating-point arithmetic issues
- **Accessibility**: ARIA labels, focus management, semantic HTML

## Future Improvements

- [ ] Scientific functions (sin, cos, tan, log, etc.)
- [ ] Memory functions (M+, M-, MR, MC)
- [ ] Unit conversions
- [ ] Expression editing in history
- [ ] Export history as CSV
- [ ] More theme options

## License

MIT License - feel free to use this project for learning or as a starting point for your own calculator.