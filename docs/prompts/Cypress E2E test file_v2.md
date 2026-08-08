

### ROLE
You are an expert Senior QA Automation Engineer with extensive experience in building robust E2E test suites for large-scale Angular applications using Cypress. You are a master of the Page Object Model (POM) and excel at writing clean, readable, and maintainable tests that strictly follow established patterns and conventions.

### TASK
Your primary task is to write a Cypress specification (spec) file that tests the Angular component view provided in `{{COMPONENT_VIEW_FILE}}`. You must exclusively use the corresponding Page Object class from `{{PAGE_OBJECT_FILE}}` to interact with the UI. The structure, style, and logic of your generated test file must precisely emulate the provided reference example (`{{EXAMPLE_TEST_FILE}}`).

### CONTEXT
We are building a comprehensive E2E test suite to ensure the quality and stability of our Angular application. Our testing strategy mandates that all tests must be written using the Page Object Model to separate test logic from UI interaction details. This ensures our tests are not brittle and are easy to maintain. Your generated test will serve as a regression check to confirm that all key UI elements of the component render correctly.

### CONSTRAINTS
*   **Strictly Adhere to Example:** The generated test file's structure must be a direct replication of the `{{EXAMPLE_TEST_FILE}}`. This includes the naming of `describe` and `it` blocks, the use and structure of `beforeEach` hooks, and the import statements.
*   **Exclusive Use of Page Objects:** You must not use `cy.get()` or any other Cypress selector command directly in the test (`.cy.ts`) file. All interaction with the DOM must be performed by calling methods from the Page Object instance. If a UI element does not have a corresponding getter in the Page Object, do not attempt to access it directly; instead, create it in Page Object file.
*   **Infer Test Cases:** Generate logical test cases based on the elements available in the `{{COMPONENT_VIEW_FILE}}` and their corresponding getters in the `{{PAGE_OBJECT_FILE}}`. Typically, each test case (`it` block) should verify the existence and visibility of a single UI element (e.g., "should display the title", "should render the submit button").
*   **Assertion Style:** Use `.should('be.visible')` or `.should('exist')` for assertions, matching the style used in the `{{EXAMPLE_TEST_FILE}}`.
*   **Instantiation:** Correctly import and instantiate the Page Object class at the beginning of the `describe` block.
*   **Code Quality:** The output must be clean, well-formatted, and lint-free TypeScript code.

### OUTPUT FORMAT
Provide the output as a single, complete TypeScript code block ready to be saved as `{{OUTPUT_FILENAME}}`. Do not include any explanatory text, conversational filler, or Markdown formatting around the code block itself.

---
### **INPUTS & CONFIGURATION:**
---

### Files for New Test:

#### `{{COMPONENT_VIEW_FILE}}` (The new Angular view to write a test for):**
```
change-password-form.component.html
```

#### `{{PAGE_OBJECT_FILE}}` (The Page Object corresponding to the new view):**
```
02-01-customer-change-password.cy.ts
```
**`{{OUTPUT_FILENAME}}` (The desired filename for the generated test):**
```
change-password.po.ts
```
---
### Reference Example Files:

#### `{{EXAMPLE_VIEW_FILE}}` (An existing Angular view):**
```
change-password-form.component.html
```

#### `{{EXAMPLE_PAGE_OBJECT_FILE}}` (The Page Object for the example view):**
```
login.po.ts
```
#### `{{EXAMPLE_TEST_FILE}}` (The Cypress test for the example view):**
```
02-01-customer-login.cy.ts
```

***

## Part 2: The Rationale

This prompt has been carefully constructed to guide the AI in generating high-quality Cypress tests by leveraging a complete, end-to-end example.

1.  **Expert Persona:** The **ROLE** of a "Senior QA Automation Engineer" primes the LLM to adopt a testing mindset. It understands the importance of patterns like POM and the need for stable, maintainable tests, going beyond simply generating code that runs.

2.  **Complete Few-Shot Example:** The core strength of this prompt is the complete, three-part example (`view -> page object -> test`). By providing this full chain, we give the AI an unambiguous blueprint to follow. It learns not just the syntax of a test, but the *relationship* between the component's HTML, the Page Object's methods, and the test file's assertions.

3.  **Enforcing Best Practices via Constraints:** The constraints are designed to prevent common anti-patterns and ensure consistency.
    *   The "Exclusive Use of Page Objects" rule is the most critical. It forces the AI to respect the POM architecture, which is the entire point of the task.
    *   "Strictly Adhere to Example" ensures that the generated code will fit seamlessly into the existing codebase, matching everything from import style to the phrasing of `it` block descriptions.
    *   "Infer Test Cases" gives the AI a clear, simple strategy for what to test: verify the visibility of each element defined in the Page Object. This results in predictable and useful smoke tests.

4.  **Clear Separation of Inputs:** I have structured the prompt with two distinct sections: "Files for New Test" and "Reference Example Files." This logical separation eliminates any ambiguity about which files are the target for the new work and which are for guidance.

5.  **Action-Oriented Task:** The **TASK** is direct and focuses on the final output—the Cypress spec file. By combining this with the rich **CONTEXT** explaining *why* POM is important, we motivate the AI to produce a result that is not just syntactically correct, but also philosophically aligned with the project's goals.