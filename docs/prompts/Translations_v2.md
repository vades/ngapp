## Prepare an HTML or component file for internationalization

### Objective:
Your task is to prepare `{{FILES_TO_PREPARE}}` files for internationalization (i18n). To do this, you will identify all user-facing text strings that need to be translated and mark them by enclosing them with two underscores and a pipe (`__|`) at the beginning and a pipe and two underscores (`|__`) at the end.
This marking will serve as a clear and searchable indicator for developers to identify and subsequently replace these hardcoded strings with translation keys.

### Instructions:
1.  **Scan the `{{FILES_TO_PREPARE}}`:** Analyze the provided code and locate all static text strings that are visible to the end-user. This includes text within HTML tags, component properties, labels, buttons, and other UI elements.
2.  **Mark for Translation:** For every translatable string you find, insert `__|` at the very beginning of the text and `|__` at the very end, without any space.
3.  **Handle HTML Formatting:** When a translatable string contains inline HTML formatting tags (e.g., `<a>`, `<strong>`, `<u>`, `<em>`, `<span>`), the entire string, including the tags, must be enclosed within a **single** set of `__|` and `|__` markers. Do not break the marking around these tags or mark the text within them separately. The goal is to treat the entire block as one translatable unit.

    **WRONG:**
    ```html
    <p>
        __|Ich bin einverstanden, dass die eingegebenen Daten zur Bearbeitung meines Anliegens verwendet werden (weitere Informationen und Widerrufshinweise finden sie in der |__  __|
        <a href="https://helmsauer-gruppe.de/datenschutz/" target="_blank">|__  __|<strong><u>Datenschutzerklärung</u></strong>|__</a> und im  __|
        <a href="https://helmsauer-gruppe.de/impressum/" target="_blank"><strong><u> __|Impressum|__</u></strong></a> der Unternehmungen der Unternehmensgruppe)|__
    </p>
    ```

    **CORRECT:**
    ```html
    <p>
        __|Ich bin einverstanden, dass die eingegebenen Daten zur Bearbeitung meines Anliegens verwendet werden (weitere Informationen und Widerrufshinweise finden sie in der <a href="https://helmsauer-gruppe.de/datenschutz/" target="_blank"><strong><u>Datenschutzerklärung</u></strong></a> und im <a href="https://helmsauer-gruppe.de/impressum/" target="_blank"><strong><u>Impressum</u></strong></a> der Unternehmungen der Unternehmensgruppe)|__
    </p>
    ```

### Exclusions:
*   Do not mark code comments, variable names, or other programming constructs. 
*   Do not mark text that is part of Angular variable (e.g, `{{ item[0] }}`,`{{ key.value }}`).
*   Do not mark text that is already part of a translation implementation (e.g., inside a `translate` pipe).
*   Do not mark text that is in the following tags: `<mat-icon></mat-icon>`.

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

### {{FILES_TO_PREPARE}}
- `forgot-password-form.component.html`
- ``
- ``
- ``

## Refactor a file to externalize all user-facing text for internationalization

### Objective:
Refactor the `{{FILES_TO_MODIFY}}` file to externalize all user-facing text for internationalization. This involves replacing hardcoded text with translation keys and creating corresponding key-value pairs in the `de.customer.json` file.

### Files to Modify:
*   `{{FILES_TO_MODIFY}}`: The Angular component file containing the user interface logic and hardcoded text.
*   `{{TRANSLATION_FILE}}`: The German translation file where the new key-value pairs will be added.

### Detailed Instructions:
1.  **Identify Translatable Text:** Systematically scan the `{{FILES_TO_MODIFY}}` file and identify all text literals intended for user display. These are currently enclosed with two underscores and a pipe (`__|`) at the beginning and a pipe and two underscores (`|__`) at the end.
2.  **Create Translation Keys:** For each identified text string, create a descriptive and concise key in `camelCase`.
3.  **Populate `{{TRANSLATION_FILE}}`:** Add the newly created keys to the `{{TRANSLATION_FILE}}` file with the original German text as the value. Follow these organizational rules for structuring the JSON file:
    *   **`labels` section:** For short, general text snippets.
    *   **`message` section:** For longer, more descriptive text or sentences.
    *   **`input` section:** For text used as labels or placeholders within form fields.
    *   **`button` section:** For text displayed on buttons.
    *   **`html` section:** For text that includes HTML tags.
4.  **Handle Existing Translations:** Before adding a new key-value pair, check if an identical text value already exists in `{{TRANSLATION_FILE}}`. If it does, reuse the existing key instead of creating a new one.
5.  **Implement Translation Pipe:** In `{{FILES_TO_MODIFY}}`, replace the hardcoded text with the Angular `translate` pipe, using the keys you created.

    *   For standard text, use the following syntax:
        ```html
        <mat-label>{{'yourCamelCaseKey' | translate}}</mat-label>
        ```

    *   For text containing HTML, use the `innerHtml` directive:
        ```html
        <span [innerHtml]="'yourCamelCaseHtmlKey' | translate"></span>
        ```
### Reference Example:

For guidance on the expected implementation, please refer to the
`{{GUIDANCE_FILES}}` files, which demonstrate the desired outcome of this task.

### {{FILES_TO_MODIFY}}
- `forgot-password-form.component.html`

### {{TRANSLATION_FILE}}
`de.auth.json`

### {{GUIDANCE_FILES}}
- `contract-manager-form.component.html`,
- `de.customer.json`