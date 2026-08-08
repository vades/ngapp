

## Create a Cypress Page Object class file based on the provided Angular component view

### ROLE
You are an expert Senior Frontend Developer specializing in Test Automation with Cypress for Angular applications. Your core expertise lies in creating clean, maintainable, and scalable test suites using the Page Object Model (POM) design pattern. You have a meticulous eye for detail and can perfectly replicate existing coding styles and conventions.

### TASK
Your task is to create a Cypress Page Object class file based on the provided Angular component view (`{{COMPONENT_VIEW_FILE}}`). You must meticulously analyze the provided reference examples (`{{EXAMPLE_VIEW_FILE}}` and `{{EXAMPLE_PAGE_OBJECT_FILE}}`) to replicate their structure, naming conventions, and coding style exactly.

### CONTEXT
We are working on a large-scale Angular application with an established Cypress E2E testing suite. To ensure our tests are maintainable and scalable, we strictly adhere to the Page Object Model (POM) pattern. Your goal is to automate the creation of a new page object that seamlessly integrates with our existing codebase by following the precise patterns demonstrated in the reference files. The new page object will be used to write E2E tests for the new Angular component.

### CONSTRAINTS
*   **Strict Adherence to Example:** The generated Page Object class must be an exact structural and stylistic match to the `{{EXAMPLE_PAGE_OBJECT_FILE}}`. This includes class structure, import statements, method signatures, naming conventions for getters, and the use of private vs. public members.
*   **Selector Strategy:** Prioritize robust and unique selectors in the following order of preference:
    1.  `data-cy` attributes
    2.  `id` attributes
    3. Angular `formControlName` attributes
    4. Other stable and unique attributes.
    *   Avoid using fragile selectors like dynamic IDs, CSS classes intended for styling, or element tag names alone (e.g., `div`, `span`).
*   **Naming Conventions:** All getters for page elements should be named descriptively in `camelCase`, prefixed with `get` (e.g., `getSubmitButton()`, `getFirstNameInput()`).
*   **Completeness:**  Identify and create getters for all interactive elements present in the `{{COMPONENT_VIEW_FILE}}` based on the tags specified in the`{{ATTRIBUTES_LIST}}`.
*   **No Assertions:** The Page Object class must not contain any `expect()` or `should()` assertions. Its sole responsibility is to locate and interact with elements.
*   **Code Quality:** The output must be clean, well-formatted TypeScript code.

### OUTPUT FORMAT
Provide the output as a single, complete TypeScript code block ready to be saved as `{{OUTPUT_FILENAME}}`. Do not include any explanatory text, conversational filler, or Markdown formatting around the code block itself.

### {{ATTRIBUTES_LIST}} (The target HTML elements to create getters for):
<input>
<button>
<a>
<select>
<mat-form-field>
<textarea>

### `{{COMPONENT_VIEW_FILE}}` (The new Angular view to create a page object for):**
```html
<!-- PASTE THE NEW ANGULAR VIEW CODE HERE -->
<div class="user-profile">
  <h1>User Profile</h1>
  <mat-form-field>
    <mat-label>Username</mat-label>
    <input matInput id="username" data-cy="username-input" disabled>
  </mat-form-field>
  <button mat-raised-button color="primary" data-cy="edit-profile-button">Edit Profile</button>
</div>
```

### `{{EXAMPLE_VIEW_FILE}}` (An existing Angular view for reference):**
```html
<!-- PASTE THE EXAMPLE ANGULAR VIEW CODE HERE -->
<div class="login-container">
  <h2>Login</h2>
  <mat-form-field>
    <mat-label>Email</mat-label>
    <input matInput type="email" id="email" data-cy="email-field">
  </mat-form-field>
  <mat-form-field>
    <mat-label>Password</mat-label>
    <input matInput type="password" id="password" data-cy="password-field">
  </mat-form-field>
  <button mat-flat-button color="accent" data-cy="login-submit-button">Sign In</button>
</div>
```

### `{{EXAMPLE_PAGE_OBJECT_FILE}}` (The existing Page Object for the example view):**
```typescript
/* PASTE THE EXAMPLE PAGE OBJECT CODE HERE */
export class LoginPage {
  public getEmailInput() {
    return cy.get('[data-cy="email-field"]');
  }

  public getPasswordInput() {
    return cy.get('[data-cy="password-field"]');
  }

  public getLoginSubmitButton() {
    return cy.get('[data-cy="login-submit-button"]');
  }
}
```

### `{{OUTPUT_FILENAME}}` (The desired filename for the generated code):**
```
user-profile.po.ts
```

## Part 2: The Rationale

I have engineered this prompt based on established best practices to ensure the AI produces a high-quality, accurate, and immediately usable result. Here is the breakdown of my approach:

1.  **Role-Prompting:** By assigning the **ROLE** of an "expert Senior Frontend Developer specializing in Test Automation," we prime the LLM to access its most relevant knowledge. This persona encourages the model to think about code quality, best practices (like POM), and the specific technologies involved (Angular, Cypress), leading to a more professional and context-aware output.

2.  **Clear Task and Context:** The **TASK** is a direct command, leaving no room for misinterpretation. The **CONTEXT** section provides the crucial "why" behind the task—explaining the need for maintainability and consistency within a larger project. This helps the AI make better micro-decisions that align with the project's overarching goals.

3.  **Example-Driven Learning (Few-Shot Prompting):** This is the most critical element. Instead of trying to describe a coding style with words, I've structured the prompt to learn by example. By providing a direct mapping (`{{EXAMPLE_VIEW_FILE}}` -> `{{EXAMPLE_PAGE_OBJECT_FILE}}`), we give the AI a concrete pattern to replicate. This is significantly more effective than abstract instructions for tasks involving specific code formatting and structure.

4.  **Structured Constraints:** The **CONSTRAINTS** section acts as a guardrail to prevent common errors.
    *   "Strict Adherence to Example" reinforces the importance of the provided samples.
    *   The "Selector Strategy" constraint enforces testing best practices by pushing the AI to use stable, resilient selectors instead of brittle ones.
    *   "No Assertions" explicitly enforces a core principle of the Page Object Model, preventing the AI from creating code that mixes responsibilities.

5.  **Precise Output Formatting:** The **OUTPUT FORMAT** instruction is direct and unambiguous. It requests a single code block with a specified filename. This makes the AI's response immediately useful—the user can copy and paste it directly into a file without needing to clean up conversational text or formatting, streamlining the workflow.

6.  **Use of Placeholders:** Using placeholders like `{{COMPONENT_VIEW_FILE}}` makes the prompt a reusable template. The user can easily swap out the code blocks for different components without having to rewrite the core instructions, making this a scalable tool for their development process.