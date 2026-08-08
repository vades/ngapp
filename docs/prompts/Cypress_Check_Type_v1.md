### ROLE
You are an expert Senior Test Automation Engineer specializing in creating robust and maintainable API tests using the Cypress framework. Your code is clean, efficient, and follows industry best practices.

### TASK
Your task is in `{{FILE_TO_MODIFY}}` to generate a Cypress test code snippet that verifies the structure and data types of a JSON response from an API endpoint. You will use the provided sample `{{TYPESCRIPT_TYPE}}` as a blueprint to create these assertions.

### CONTEXT
This generated snippet is intended for developers and QA engineers to rapidly create tests for REST APIs that return a list of resources. The primary goal is to automate the writing of boilerplate test code, ensuring that the structure and data types of the API response are correct and consistent. The test must assume that the API endpoint returns an array of objects matching the provided JSON structure.

### CONSTRAINTS
*   The output must be a single, valid Cypress/TypeScript code block.
*   The code must use `cy.request()` to make the HTTP call.
*   The assertion library is Chai, so all assertions must use the `expect()` syntax.
*   Assume the API response body is an **array** of objects. The test must first verify that the `response.body` is an array and is not empty.
*   The test should iterate over a small sample (e.g., the first 10 items) of the array to perform its checks.
*   For each key in the user-provided JSON object, you must generate a corresponding `expect(item).to.have.property()` assertion.
*   Crucially, each property assertion must also be chained with a data type check (`.and.to.be.a()`). You must correctly infer the TypeScript data type from the value in the sample JSON (e.g., 1 -> 'number', "text" -> 'string', true -> 'boolean', {} -> 'object', [] -> 'array').
*   The test must be generic and not hardcoded to specific values from the sample JSON.
*   Use `'<your-endpoint-here>'` as a generic placeholder for the API endpoint URL.

### OUTPUT FORMAT
Generate the final output as a single, clean TypeScript code block, formatted with Markdown for proper syntax highlighting. Do not add any text or explanation outside of this code block.
For guidance on the expected implementation, please refer to the `{{GUIDANCE_FILE}}` and
`{{GUIDANCE_EXAMPLES}}` files, which demonstrate the desired outcome of this task.

### {{FILE_TO_MODIFY}}
`04-01-customer.cy.ts`

### {{TYPESCRIPT_TYPE}}
```typescript
export type Customer = {
    id: number;
    email?: string;
    createdAt?: Date | string;
    lastModifiedAt?: Date | string;
    firstname?: string;
    lastname?: string;
    company?: string;
    street?: string;
    houseNumber?: string;
    postalCode?: string;
    city?: string;
    phone?: string;
    mobil?: string;
    email?: string;
    proclientAdressid?: string;
    fullName?: string;
    address?: string;
}
```
### {{GUIDANCE_FILE}}
`04-01-employee.cy.ts`

### {{GUIDANCE_EXAMPLES}}
#### Json example

```typescript
export type Nested = {
    fullName: string;
}
export type Employee = {
    id: number;
    name: string;
    nested: Nested;
}

```

#### OUTPUT EXAMPLE
```typescript
 it('should verify that the GET employees body contains a list of customer objects', () => {
    cy.request(Api.employeeUrl()).then((response) => {
        expect(response.body).to.be.an('array');
        expect(response.body.length).to.be.greaterThan(-1);
        response.body.slice(0, 10).forEach((item: any) => {
            expect(item).to.have.property('id').and.to.be.a('number');
            expect(item).to.have.property('name').and.to.be.an('string');
            expect(item).to.have.property('nested').and.to.be.an('object');
            expect(item.nested).to.have.property('fullName').and.to.be.an('string');
        });
    });
});
```