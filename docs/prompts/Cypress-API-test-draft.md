Create simple Cypress test drafts for a list of APIs. The purpose of these drafts is to outline the test structure with a description and a log message.

Please generate a Cypress test file that includes a 1 `describe` block and `it` for each of the following API endpoints. Each `it` block should have a descriptive title and a `cy.log()` message indicating the action being performed.

### Example of desired output format:

```typescript
import { Api } from '../../support';

describe('Potential API Testing', () => {

    it('should generate a PDF for a given potential (GET /api/potential/{id}/pdf)', () => {
        cy.log('Draft: Test generating a PDF for a specific potential by ID');
    });

    it('should create a Potential resource (POST /api/potentials)', () => {
        cy.log('Draft: Test creating a new Potential resource');
    });

    it('should retrieve a Potential resource (GET /api/potentials/{id})', () => {
        cy.log('Draft: Test retrieving a Potential resource by ID');
    });

    it('should replace a Potential resource (PUT /api/potentials/{id})', () => {
        cy.log('Draft: Test replacing a Potential resource by ID');
    });

});
```

### APIs to create test drafts for:
1. GET /api/peps/{id}/pdf: Generates PDF for a given PEP.
2. POST /api/peps: Creates a PEP resource.
3. GET /api/peps/{id}: Retrieves a PEP resource.
4. PUT /api/peps/{id}: Replaces the PEP resource.