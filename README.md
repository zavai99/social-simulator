# City Air Manager — Social Simulator

A small browser-based decision game about managing a city affected by PM2.5 air pollution. Players take the role of a provincial governor and choose how to respond to public issues while balancing the city budget, public approval, and air quality.

> **Project status:** This is an older project and is not actively maintained. The repository is kept public as a learning/demo project. Issues and pull requests are welcome, but responses are not guaranteed.

## Live demo

[Play City Air Manager](https://social-simulator-gules.vercel.app)

## Features

- Two decision scenarios: industrial air pollution and traffic congestion.
- Three city indicators: budget, public approval, and air quality.
- Each choice changes the indicators.
- The game ends when a scenario sequence is completed or an indicator reaches zero.
- Thai-language interface.

## Built with

- HTML
- CSS
- Vanilla JavaScript

There is no build step and no third-party runtime dependency.

## Getting started

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/zavai99/social-simulator.git
   cd social-simulator
   ```

2. Open `index.html` in a modern web browser.

You can also serve the folder with any static file server. No package installation is required.

## How to play

1. Open the game in your browser.
2. Read the current city event.
3. Choose one of the two available responses.
4. Watch how your decision changes the budget, public approval, and air-quality indicators.
5. Continue until all events are complete or an indicator reaches zero.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
├── tests/
└── .github/
    ├── ISSUE_TEMPLATE/
    └── workflows/
```

The repository also contains a `social-simulator/` subdirectory with a copy of the original app files.

## Tests

The project uses Node.js's built-in test runner; no dependencies are needed.

```bash
node --check script.js
node --test
```

GitHub Actions runs these checks when changes are pushed or a pull request is opened.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. As this project is not actively maintained, please understand that review may take time or may not happen.

## License

This project is distributed under the [MIT License](LICENSE).
