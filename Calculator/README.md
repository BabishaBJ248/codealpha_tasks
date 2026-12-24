# Calculator

A responsive calculator built with HTML, CSS and JavaScript .

## Features
- Addition, subtraction, multiplication and division
- Clear (C) and delete (⌫)
- Decimal support
- Divide-by-zero handling
- Floating-point fix (0.1 + 0.2 = 0.3)
- Chained operations (5 + 3 × 2)
- Shows the full expression after calculating (12 × 4 =)
- Keyboard support
- Responsive design

## Technologies Used
- HTML5 (semantic structure, data attributes)
- CSS3 (Grid, variables, transitions)
- JavaScript (DOM manipulation, event delegation, state management)

## How to Run
1. Download or clone this repository
2. Open `index.html` in any browser

## Keyboard Shortcuts
| Key | Action |
|---|---|
| 0-9 and . | Enter numbers |
| + - * / | Operators |
| Enter or = | Calculate |
| Backspace | Delete last digit |
| Escape | Clear all |

## Screenshot
![Calculator](screenshot.png)

## What I Learned
- How HTML, CSS and JavaScript work together
- Managing state with variables and updating the screen from one function
- Event delegation: one click listener for all buttons using `data-` attributes
- Handling edge cases like divide by zero and floating-point errors