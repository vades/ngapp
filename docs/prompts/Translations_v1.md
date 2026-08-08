## Prepare an HTML or component file for internationalization

### Objective:
Your task is to prepare an HTML or component file for internationalization (i18n). To do this, you will identify all user-facing text strings that need to be translated and mark them by prepending three question marks (`???`) directly to the beginning of each string.
This marking will serve as a clear and searchable indicator for developers to identify and subsequently replace these hardcoded strings with translation keys.

### Instructions:
1.  **Scan the File:** Analyze the provided code and locate all static text strings that are visible to the end-user. This includes text within HTML tags, component properties, labels, buttons, and other UI elements.
2.  **Mark for Translation:** For every translatable string you find, insert `???` at the very beginning of the text, without any space.

### Exclusions:
*   Do not mark code comments, variable names, or other programming constructs.
*   Do not mark text that is already part of a translation implementation (e.g., inside a `translate` pipe).
*  Do not mark text that is in following tags: `<mat-icon></mat-icon>`.

### Example:

**Original Code:**
```html
<span>Absender</span>
<mat-label>Your Name</mat-label>
<button>Submit Application</button>
```

**Modified Code:**
```html
<span>__|Absender|__</span>
<mat-label>__|Your Name|__</mat-label>
<button>__|Submit Application|__</button>
```

## Refactor a file to externalize all user-facing text for internationalization

### Objective:
Refactor the `my-data-overview.component.html` file to externalize all user-facing text for internationalization. This involves replacing hardcoded text with translation keys and creating corresponding key-value pairs in the `de.customer.json` file.

### Files to Modify:
*   `my-data-overview.component.html`: The Angular component file containing the user interface logic and hardcoded text.
*   `de.customer.json`: The German translation file where the new key-value pairs will be added.

### Detailed Instructions:
1.  **Identify Translatable Text:** Systematically scan the `{{SOURCE_FILE}}` file and identify all text literals intended for user display. These are currently marked with `???` at the beginning.
2.  **Create Translation Keys:** For each identified text string, create a descriptive and concise key in `camelCase`.
3.  **Populate `{{TRANSLATION_FILE}}`:** Add the newly created keys to the `{{TRANSLATION_FILE}}` file with the original German text as the value. Follow these organizational rules for structuring the JSON file:
    *   **`labels` section:** For short, general text snippets.
    *   **`message` section:** For longer, more descriptive text or sentences.
    *   **`input` section:** For text used as labels or placeholders within form fields.
    *   **`button` section:** For text displayed on buttons.
    *   **`html` section:** For text that includes HTML tags.
4.  **Handle Existing Translations:** Before adding a new key-value pair, check if an identical text value already exists in `{{TRANSLATION_FILE}}`. If it does, reuse the existing key instead of creating a new one.
5.  **Implement Translation Pipe:** In `{{SOURCE_FILE}}`, replace the hardcoded text with the Angular `translate` pipe, using the keys you created.

    *   For standard text, use the following syntax:
        ```html
        <mat-label>{{'yourCamelCaseKey' | translate}}</mat-label>
        ```

    *   For text containing HTML, use the `innerHtml` directive:
        ```html
        <span [innerHtml]="'yourCamelCaseHtmlKey' | translate"></span>
        ```

### {{SOURCE_FILE}}
`???`
### {{TRANSLATION_FILE}}
`de.customer.json`
### Reference Example:

For guidance on the expected implementation, please refer to the 
- `contract-manager-form.component.html`, 
 which demonstrates the desired outcome of this task.