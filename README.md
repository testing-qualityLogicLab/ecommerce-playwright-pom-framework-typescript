# 🛒 E-Commerce Playwright POM Framework (TypeScript)

A scalable and maintainable **Playwright Test Automation Framework** built with **TypeScript** using the **Page Object Model (POM)** design pattern.

This framework is designed for testing modern e-commerce web applications with clean architecture, reusable components, and best automation practices.

---

## 🚀 Tech Stack

* 🎭 [Playwright](https://playwright.dev/)
* 📘 TypeScript
* 🧱 Page Object Model (POM)
* 📊 Playwright HTML Reports
* 🌍 Cross-browser Testing (Chromium, Firefox, WebKit)

---

## 📂 Project Structure

```
ecommerce-playwright-pom-framework-typescript/
│
├── tests/                # Test specifications
│
├── pages/                # Page Object classes
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── ProductPage.ts
│   └── CartPage.ts
│
├── fixtures/             # Custom fixtures (if any)
│
├── utils/                # Utilities / helpers
│
├── playwright.config.ts  # Playwright configuration
│
├── package.json
└── README.md
```

---

## 🧠 Framework Design

This framework follows:

### ✅ Page Object Model (POM)

* Each page is represented as a class
* Locators and actions are encapsulated
* Test files remain clean and readable
* High reusability & maintainability

### ✅ Base Page

* Common methods shared across pages
* Reduces code duplication

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/testing-qualityLogicLab/ecommerce-playwright-pom-framework-typescript.git
cd ecommerce-playwright-pom-framework-typescript
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Running Tests

### Run all tests

```bash
npx playwright test
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run tests in specific browser

```bash
npx playwright test --project=chromium
```

### Run a specific test file

```bash
npx playwright test tests/login.spec.ts
```

---

## 📊 Viewing Reports

After execution:

```bash
npx playwright show-report
```

Playwright generates an interactive HTML report with:

* Test steps
* Screenshots (if configured)
* Trace files
* Video recordings (if enabled)

---

## 🧩 Sample Test Flow Covered

✔️ User Login
✔️ Product Selection
✔️ Add to Cart
✔️ Checkout Validation

---

## 🌐 Cross Browser Support

Configured browsers:

* Chromium
* Firefox
* WebKit

Modify `playwright.config.ts` to adjust browser settings.

---

## 🔧 Configuration

Key configurations are managed inside:

```
playwright.config.ts
```

You can configure:

* Base URL
* Timeouts
* Retries
* Parallel execution
* Reporter settings
* Browser projects

---

## 📸 Debugging Options

Run in debug mode:

```bash
npx playwright test --debug
```

Run with trace enabled:

```bash
npx playwright test --trace on
```

---

## 📌 Best Practices Followed

* Clean Page Object implementation
* Separation of test logic & UI logic
* Reusable locators and actions
* Type-safe implementation using TypeScript
* Scalable folder structure

---

## 🧑‍💻 Author

Quality Logic Lab

GitHub: [https://github.com/testing-qualityLogicLab](https://github.com/testing-qualityLogicLab)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request
