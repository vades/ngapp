-----

## Angular CLI Cheat Sheet

This cheat sheet provides a quick reference for common Angular CLI commands and their descriptions, along with links to the official documentation for more detailed information.

| Title | Description | Link |
|---|---|---|
| `ng new` | Creates a new Angular workspace and an initial application. | [https://angular.dev/cli/new](https://angular.dev/cli/new) |
| `ng generate` (or `ng g`) | Generates and/or modifies files based on a schematic (e.g., components, services, modules). | [https://angular.dev/cli/generate](https://angular.dev/cli/generate) |
| `ng serve` | Builds and serves your application locally, rebuilding on file changes. | [https://angular.dev/tools/cli/serve](https://angular.dev/tools/cli/serve) |
| `ng build` | Compiles an Angular application or library into an output directory. | [https://angular.dev/reference/configs/workspace-config\#build-target](https://www.google.com/search?q=https://angular.dev/reference/configs/workspace-config%23build-target) |
| `ng test` | Runs unit tests in a project. | [https://angular.dev/cli/test](https://angular.dev/cli/test) |
| `ng e2e` | Builds and serves an Angular application, then runs end-to-end tests. | [https://angular.dev/tools/cli/end-to-end](https://angular.dev/tools/cli/end-to-end) |
| `ng lint` | Runs linting tools on Angular application code in a given project folder. | [https://angular.dev/cli/lint](https://angular.dev/cli/lint) |
| `ng add` | Adds support for an external library to your project. | [https://angular.dev/cli/add](https://angular.dev/cli/add) |
| `ng update` | Updates your workspace and its dependencies. | [https://angular.dev/cli/update](https://angular.dev/cli/update) |
| `ng deploy` | Invokes the deploy builder for a specified project or for the default project in the workspace. | [https://angular.dev/cli/deploy](https://angular.dev/cli/deploy) |
| `ng config` | Retrieves or sets Angular configuration values in the `angular.json` file. | [https://angular.dev/cli/config](https://angular.dev/cli/config) |
| `ng version` | Outputs Angular CLI version. | [https://angular.dev/cli/version](https://angular.dev/cli/version) |
| `ng help` | Lists available commands and their short descriptions, or provides help for a specific command. | [https://angular.dev/cli](https://angular.dev/cli) |

-----

## Angular Configuration Cheat Sheet

This cheat sheet provides an overview of key Angular configuration files and their purposes.

| Title                                     | Description                                                                                                                                                                            | Link |
|-------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------|
| `angular.json`                            | The main configuration file for an Angular workspace, defining how projects are built, served, and tested. It acts as the blueprint for the Angular CLI to manage your application(s). |      |
| `$schema` (in `angular.json`)             | Specifies the JSON schema for validating the `angular.json` file, aiding in auto-completion and error checking in IDEs.                                                                |      |
| `version` (in `angular.json`)             | Indicates the version of the `angular.json` file schema.                                                                                                                               |      |
| `newProjectRoot` (in `angular.json`)      | Defines the folder where new projects generated within the workspace will be created, promoting a monorepo structure.                                                                  |      |
| `projects` (in `angular.json`)            | The core object holding configurations for all projects within your Angular workspace.                                                                                                 |      |
| `projectType` (in `angular.json`)         | Specifies whether a project is an `application` (deployable) or a `library`.                                                                                                           |      |
| `schematics` (in `angular.json`)          | Defines default options for generating Angular artifacts (components, services, etc.) at either a project-specific or global workspace level.                                          |      |
| `root` (in `angular.json`)                | The root directory of a project relative to the workspace root.                                                                                                                        |      |
| `sourceRoot` (in `angular.json`)          | The root directory for the source files of a project, relative to its root.                                                                                                            |      |
| `prefix` (in `angular.json`)              | A string Angular prepends to generated selectors for components and directives within a project, preventing naming collisions.                                                         |      |
| `architect` (in `angular.json`)           | Defines various build targets and their configurations for a project, including `build`, `serve`, `extract-i18n`, and `test`.                                                          |      |
| `build` target (in `angular.json`)        | Configuration for building the application, including output path, main files, polyfills, TypeScript configuration, assets, styles, and scripts.                                       |      |
| `serve` target (in `angular.json`)        | Configuration for running the development server.                                                                                                                                      |      |
| `extract-i18n` target (in `angular.json`) | Configuration for extracting internationalization (i18n) messages.                                                                                                                     |      |
| `test` target (in `angular.json`)         | Configuration for running unit tests using Karma.                                                                                                                                      |      |
| `cli` (in `angular.json`)                 | Contains configurations related to the Angular CLI itself, such as disabling analytics.                                                                                                |      |
| `src/environments/environment.ts`         | Part of Angular's mechanism for managing different configuration settings based on the environment (development, production, staging), automatically swapped during the build process. |      |

-----

## Angular Directory Structure and Main Files Cheat Sheet

This cheat sheet details the purpose of key directories and files within an Angular `src` folder.

| Title                        | Description                                                                                                                                                                                                                                                                   | Link |
|------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------|
| `app.component.html`         | The main template for your Angular application's root component (`AppComponent`), defining the primary HTML structure, typically including navigation, headers, and `<router-outlet>`.                                                                                        |      |
| `app.module.ts`              | The root module of your Angular application, responsible for bootstrapping and organizing the application. It uses the `@NgModule` decorator to define metadata, declare components, import other modules, register services, and specify the root component(s) to bootstrap. |      |
| `app-routing.module.ts`      | A dedicated module for configuring the routing of your Angular application, using `RouterModule` and `Routes` to define URL paths and their corresponding components. It uses `forRoot()` for the root module and `forChild()` for feature modules.                           |      |
| `app` directory              | The core directory of your Angular application, containing all application-specific logic, components, and features.                                                                                                                                                          |      |
| `app/components` directory   | Houses **Angular global reusable components**, which are self-contained UI building blocks for modular and maintainable code.                                                                                                                                                 |      |
| `app/directives` directory   | Contains **Angular directives**, special instructions that add behavior to DOM elements or transform the DOM, extending HTML with new attributes or elements.                                                                                                                 |      |
| `app/guards` directory       | Stores **Angular guards**, classes implementing interfaces like `CanActivate` to control navigation and access to different parts of your application.                                                                                                                        |      |
| `app/interceptors` directory | Holds **Angular interceptors**, services implementing `HttpInterceptor` to modify HTTP requests and responses for tasks like authentication or error handling.                                                                                                                |      |
| `app/modules` directory      | Stores **components and views for application features** named in your Angular routes, organizing the application into logical, manageable units.                                                                                                                             |      |
| `app/pipes` directory        | Contains **Angular pipes**, simple functions that transform data before displaying it in the template for cleaner presentation.                                                                                                                                               |      |
| `app/services` directory     | Houses **Angular services**, classes encapsulating business logic, data fetching, or other functionalities shared across multiple components, promoting reusability.                                                                                                          |      |
| `app/store` directory        | Where classes managing **@ngrx/signals states** are found, providing reactive state management.                                                                                                                                                                               |      |
| `app/types` directory        | Contains **TypeScript types** used throughout your application to define data structure shapes, improving readability and error checking.                                                                                                                                     |      |
| `app/utils` directory        | Holds **utility functions or helper classes** for common, reusable tasks that are generic and can be used across the application.                                                                                                                                             |      |
| `app/validators` directory   | Stores **Angular validators**, functions that check the validity of user input in forms, enforcing rules and providing feedback.                                                                                                                                              |      |
| `assets` directory           | Suitable for storing **static files** (images, fonts, icons, global stylesheets) that are directly served by the web server and not compiled by Angular.                                                                                                                      |      |
| `assets/fonts` directory     | Specifically holds **font files** used in your application.                                                                                                                                                                                                                   |      |
| `assets/icons` directory     | Specifically holds **icon files** used in your application.                                                                                                                                                                                                                   |      |
| `assets/images` directory    | Specifically holds **image files** used in your application.                                                                                                                                                                                                                  |      |
| `assets/styles` directory    | Specifically holds **global stylesheet files** that apply across your entire application.                                                                                                                                                                                     |      |
| `environments` directory     | Contains **Angular environment files** that define configuration variables varying by environment (e.g., development, production), allowing easy switching.                                                                                                                   |      |

-----

## Installed Libraries Cheat Sheet

This cheat sheet lists commonly installed libraries in Angular projects.

| Title                                        | Description                                                                         | Link                                                                                                           |
|----------------------------------------------|-------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| @angular-material-components/datetime-picker | An Angular Material component for selecting dates and times.                        | [https://github.com/h2qutc/angular-material-components](https://github.com/h2qutc/angular-material-components) |
| @angular-material-components (Collection)    | A collection of additional Angular Material components.                             | [https://material.angular.dev/components/categories](https://material.angular.dev/components/categories)       |
| NgRx Operators                               | RxJS operators specifically designed for use with NgRx, enhancing state management. | [https://ngrx.io/docs](https://ngrx.io/docs)                                                                   |
| NgRx Signals                                 | A library from NgRx that provides reactive state management using Angular Signals.  | [https://ngrx.io/guide/signals](https://ngrx.io/guide/signals)                                                 |
| jwt-decode                                   | A small library for decoding JSON Web Tokens (JWTs) in the browser and Node.js.     | [https://github.com/auth0/jwt-decode](https://github.com/auth0/jwt-decode)                                     |
| Tailwind CSS                                 | A utility-first CSS framework for rapidly building custom user interfaces.          | [https://v3.tailwindcss.com/](https://v3.tailwindcss.com/)                                                     |
| PostCSS                                      | A tool for transforming CSS with JavaScript plugins.                                | [https://postcss.org/](https://postcss.org/)                                                                   |
| Autoprefixer                                 | A PostCSS plugin to parse CSS and add vendor prefixes to CSS rules.                 | [https://github.com/postcss/autoprefixer](https://github.com/postcss/autoprefixer)                             |

-----

## Angular Resources Cheat Sheet

This cheat sheet provides a curated list of useful Angular links, focusing on official documentation, best practices,
performance optimization, and community resources.

| Title                                                            | Description                                                                                                                                   | Link                                                                                                                                                                     |
|------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| What is Angular?                                                 | An overview of Angular, its features, and core concepts on the new documentation site.                                                        | [https://angular.dev/overview](https://angular.dev/overview)                                                                                                             |
| Angular CLI Documentation                                        | The primary reference for all Angular CLI commands.                                                                                           | [https://angular.dev/cli](https://angular.dev/cli)                                                                                                                       |
| Angular Style Guide                                              | Official guidelines for consistent code quality, naming conventions, and project structure.                                                   | [https://angular.dev/style-guide](https://angular.dev/style-guide)                                                                                                       |
| Signals Guide                                                    | In-depth guide on Angular's fine-grained reactivity model for state updates.                                                                  | [https://angular.dev/guide/signals](https://angular.dev/guide/signals)                                                                                                   |
| Angular Best Practices (from third-party)                        | A comprehensive article discussing various best practices, including file naming, folder structure, lazy loading, and memory leak prevention. | [https://aglowiditsolutions.com/blog/angular-best-practices/](https://aglowiditsolutions.com/blog/angular-best-practices/)                                               |
| The Top 50 Tips for Better Angular Development                   | A curated list of tips for improving Angular development, covering CLI usage, type safety, modularization, and more.                          | [https://developer.mescius.com/blogs/the-top-50-tips-for-better-angular-development](https://developer.mescius.com/blogs/the-top-50-tips-for-better-angular-development) |
| Angular Performance Optimization: Everything You Need to Know    | A detailed guide on optimizing Angular application performance, including change detection, lazy loading, and web workers.                    | [https://www.devacetech.com/insights/angular-performance-optimization](https://www.devacetech.com/insights/angular-performance-optimization)                             |
| 9 Effective Ways to Optimize Performance of Angular Apps in 2024 | Another excellent resource for performance tuning, covering AoT compilation, tree shaking, and server-side rendering.                         | [https://nintriva.com/blog/optimize-angular-app-performance/](https://nintriva.com/blog/optimize-angular-app-performance/)                                               |
| Angular.love - Blog and community for Angular fans               | A blog with articles on Angular news, in-depth guides, and tips.                                                                              | [https://angular.love/](https://angular.love/)                                                                                                                           |
| Angular Best Practices and Security                              | A guide that covers both general best practices and specific security measures in Angular.                                                    | [https://www.tatvasoft.com/blog/angular-optimization-and-best-practices/](https://www.tatvasoft.com/blog/angular-optimization-and-best-practices/)                       |

-----