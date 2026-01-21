# Organization-Level Cursor Rules

This document outlines organization-wide standards and practices that should be applied across all repositories and projects. These rules provide a foundation for consistency, quality, and collaboration across teams.

## Table of Contents

1. [Code Quality Standards](#code-quality-standards)
2. [Security Standards](#security-standards)
3. [Performance Standards](#performance-standards)
4. [Accessibility Standards](#accessibility-standards)
5. [Git and Workflow Standards](#git-and-workflow-standards)
6. [Documentation Standards](#documentation-standards)
7. [Design System Standards](#design-system-standards)
8. [Testing Standards](#testing-standards)
9. [Dependency Management](#dependency-management)
10. [Deployment Standards](#deployment-standards)

---

## Code Quality Standards

### TypeScript Standards

- **Type Safety**: Use strict TypeScript settings where possible
  - Enable `strict` mode in `tsconfig.json`
  - Avoid `any` types - use `unknown` if type is truly unknown
  - Use explicit return types for public functions
  - Leverage TypeScript's type inference for internal code

- **Type Definitions**: 
  - Define types before implementation
  - Use interfaces for object shapes that might be extended
  - Use types for unions, intersections, and aliases
  - Export types that are used across modules

### Code Organization

- **File Structure**: Follow consistent project structure
  - Feature-based organization preferred
  - Separate concerns (components, services, types, utils)
  - Keep files focused and under 300 lines when possible

- **Naming Conventions**:
  - Use descriptive names that indicate purpose
  - Follow language/framework conventions (e.g., PascalCase for React components)
  - Avoid abbreviations unless widely understood
  - Use consistent patterns across projects

### Code Review Standards

- **Pull Request Requirements**:
  - All code must be reviewed before merge
  - Minimum 1 approval required (2 for critical changes)
  - All CI checks must pass
  - No merge of broken builds

- **Code Review Focus Areas**:
  - Functionality and correctness
  - Code quality and maintainability
  - Performance implications
  - Security considerations
  - Accessibility compliance
  - Test coverage

### Linting and Formatting

- **ESLint**: Configure and enforce consistent linting
  - Use project-specific ESLint configurations
  - Fix all linting errors before PR submission
  - Maintain consistent rules across repositories

- **Formatting**: Use automated formatting tools
  - Prettier or ESLint for formatting
  - Consistent indentation (2 spaces for JS/TS)
  - Consistent quote style (single or double, be consistent)
  - Trailing commas in multi-line structures

---

## Security Standards

### Authentication and Authorization

- **Authentication**: 
  - Use established auth providers (AWS Cognito, Auth0, etc.)
  - Implement secure session management
  - Use HTTPS for all authentication flows
  - Never store passwords in plain text

- **Authorization**:
  - Implement role-based access control (RBAC)
  - Validate permissions on both client and server
  - Use least privilege principle
  - Audit authorization decisions

### Data Protection

- **Sensitive Data**:
  - Never commit secrets, API keys, or credentials
  - Use environment variables or secret management services
  - Encrypt sensitive data at rest and in transit
  - Implement data sanitization for user inputs

- **Input Validation**:
  - Validate and sanitize all user inputs
  - Use parameterized queries for database operations
  - Implement rate limiting for API endpoints
  - Validate file uploads (type, size, content)

### Dependency Security

- **Regular Audits**:
  - Run security audits regularly (e.g., `npm audit`)
  - Keep dependencies up to date
  - Use Dependabot or similar tools for automated updates
  - Review and approve security patches promptly

- **Vulnerability Management**:
  - Monitor for security advisories
  - Have a process for responding to critical vulnerabilities
  - Test updates in staging before production
  - Document security-related changes

---

## Performance Standards

### Frontend Performance

- **Core Web Vitals**:
  - Largest Contentful Paint (LCP): < 2.5 seconds
  - First Input Delay (FID): < 100 milliseconds
  - Cumulative Layout Shift (CLS): < 0.1

- **Bundle Size**:
  - Monitor bundle sizes regularly
  - Use code splitting for large applications
  - Lazy load routes and heavy components
  - Remove unused dependencies

- **Asset Optimization**:
  - Optimize images (WebP, proper sizing, lazy loading)
  - Minify CSS and JavaScript
  - Use CDN for static assets
  - Implement proper caching strategies

### Backend Performance

- **API Response Times**:
  - Average response time: < 200ms for simple operations
  - Complex operations: < 1 second
  - Implement proper pagination for large datasets
  - Use caching for frequently accessed data

- **Database Performance**:
  - Optimize database queries
  - Use indexes appropriately
  - Implement connection pooling
  - Monitor and optimize slow queries

### Monitoring

- **Performance Monitoring**:
  - Implement performance monitoring (e.g., Sentry, DataDog)
  - Track key performance metrics
  - Set up alerts for performance degradation
  - Regular performance audits and optimization

---

## Accessibility Standards

### WCAG 2.1 Compliance

Target **WCAG 2.1 Level AA** compliance for all applications.

### Key Requirements

- **Keyboard Navigation**:
  - All interactive elements must be keyboard accessible
  - Logical tab order
  - Visible focus indicators
  - Keyboard shortcuts where appropriate

- **Screen Readers**:
  - Use semantic HTML elements
  - Provide ARIA labels when semantic HTML isn't sufficient
  - Use proper ARIA roles and properties
  - Test with screen readers (NVDA, JAWS, VoiceOver)

- **Visual Accessibility**:
  - Minimum color contrast ratio: 4.5:1 for text
  - Don't rely solely on color to convey information
  - Support zoom up to 200% without horizontal scrolling
  - Provide text alternatives for images

- **Focus Management**:
  - Manage focus in single-page applications
  - Return focus to appropriate elements after modal/dialog close
  - Provide skip links for navigation

### Testing

- **Automated Testing**:
  - Use accessibility testing tools (axe-core, Lighthouse)
  - Include accessibility checks in CI/CD pipeline
  - Fix critical accessibility issues before merge

- **Manual Testing**:
  - Test with keyboard only
  - Test with screen readers
  - Test with different zoom levels
  - Test with browser extensions disabled

---

## Git and Workflow Standards

### Branching Strategy

- **Feature Branch Workflow**:
  - Create feature branches from `main` or `develop`
  - Use descriptive branch names: `feature/add-user-authentication`
  - Prefix with type: `feature/`, `fix/`, `hotfix/`, `refactor/`

- **Branch Naming**:
  - Use lowercase and hyphens
  - Include ticket/issue number if applicable
  - Be descriptive: `feature/user-profile-settings` not `feature/updates`

### Commit Messages

- **Conventional Commits Format**:
  ```
  <type>(<scope>): <subject>

  <body>

  <footer>
  ```

- **Types**:
  - `feat`: New feature
  - `fix`: Bug fix
  - `docs`: Documentation changes
  - `style`: Code style changes (formatting)
  - `refactor`: Code refactoring
  - `test`: Adding or updating tests
  - `chore`: Maintenance tasks

- **Examples**:
  ```
  feat(auth): add email verification flow
  fix(chat): resolve message duplication issue
  docs(readme): update installation instructions
  ```

### Pull Request Process

- **PR Requirements**:
  - Clear, descriptive title
  - Detailed description of changes
  - Link to related issues/tickets
  - Screenshots for UI changes
  - Test instructions when applicable

- **PR Review**:
  - Address all review comments
  - Keep PRs focused and reasonably sized
  - Rebase before merge (or squash commits)
  - Ensure CI checks pass

### Versioning

- **Semantic Versioning (SemVer)**:
  - Major.Minor.Patch (e.g., 1.2.3)
  - Major: Breaking changes
  - Minor: New features (backwards compatible)
  - Patch: Bug fixes (backwards compatible)

---

## Documentation Standards

### Code Documentation

- **Inline Comments**:
  - Explain "why" not "what"
  - Document complex logic or business rules
  - Update comments when code changes

- **JSDoc Comments**:
  - Document public APIs
  - Include parameter descriptions
  - Include return type descriptions
  - Provide usage examples for complex functions

### Project Documentation

- **README.md**:
  - Project overview and purpose
  - Installation instructions
  - Usage examples
  - Development setup
  - Contributing guidelines

- **API Documentation**:
  - Document all public APIs
  - Include request/response examples
  - Document authentication requirements
  - Keep documentation up to date

### Architecture Documentation

- **Decision Records**:
  - Document significant architectural decisions
  - Explain rationale and alternatives considered
  - Include context and consequences

- **System Diagrams**:
  - Maintain up-to-date architecture diagrams
  - Document data flows
  - Include component interactions

---

## Design System Standards

### Component Library

- **Design System**:
  - Use established design system (shadcn/ui, Material-UI, etc.)
  - Maintain consistency across applications
  - Document component usage and variants

- **Custom Components**:
  - Follow design system patterns
  - Ensure accessibility compliance
  - Document component API
  - Maintain visual consistency

### Design Tokens

- **Consistency**:
  - Use consistent spacing scale
  - Use consistent color palette
  - Use consistent typography scale
  - Use consistent breakpoints for responsive design

### Responsive Design

- **Mobile-First Approach**:
  - Design for mobile first
  - Progressive enhancement for larger screens
  - Test on multiple device sizes
  - Ensure touch targets are appropriately sized (minimum 44x44px)

---

## Testing Standards

### Test Coverage

- **Minimum Coverage**:
  - Critical paths: 80%+ coverage
  - Utilities and helpers: 90%+ coverage
  - Overall project: 70%+ coverage

- **Testing Levels**:
  - Unit tests for utilities and helpers
  - Integration tests for component interactions
  - End-to-end tests for critical user flows
  - Accessibility tests for UI components

### Test Quality

- **Test Characteristics**:
  - Tests should be isolated and independent
  - Tests should be deterministic
  - Tests should be maintainable
  - Tests should be fast

- **Test Naming**:
  - Use descriptive test names
  - Follow pattern: `should [expected behavior] when [condition]`
  - Example: `should display error message when API call fails`

### Continuous Integration

- **CI Requirements**:
  - All tests must pass before merge
  - Run linting and type checking
  - Run security audits
  - Run accessibility checks

---

## Dependency Management

### Dependency Selection

- **Criteria**:
  - Well-maintained and actively developed
  - Good documentation and community support
  - License compatibility
  - Security record

- **Version Pinning**:
  - Pin exact versions for production dependencies
  - Use semantic versioning ranges for development dependencies
  - Regular dependency updates
  - Test updates thoroughly

### Dependency Updates

- **Update Process**:
  - Review changelogs before updating
  - Test updates in development environment
  - Update one dependency at a time when possible
  - Document breaking changes

---

## Deployment Standards

### Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Linting and type checking passing
- [ ] Security audits passed
- [ ] Performance benchmarks met
- [ ] Accessibility checks passed
- [ ] Documentation updated
- [ ] Environment variables configured
- [ ] Database migrations tested

### Deployment Process

- **Environments**:
  - Development → Staging → Production
  - Never deploy directly to production from feature branches
  - Require approval for production deployments

- **Rollback Plan**:
  - Maintain ability to rollback quickly
  - Test rollback procedures regularly
  - Document rollback steps

### Monitoring and Alerting

- **Post-Deployment**:
  - Monitor error rates
  - Monitor performance metrics
  - Set up alerts for critical issues
  - Verify key functionality

---

## Implementation

### Adoption Strategy

1. **Phase 1**: Establish baseline standards (Code Quality, Security)
2. **Phase 2**: Implement testing and documentation standards
3. **Phase 3**: Enforce performance and accessibility standards
4. **Phase 4**: Continuous improvement and refinement

### Enforcement

- **Automated Checks**: Use CI/CD to enforce standards where possible
- **Code Reviews**: Reviewers should check compliance with standards
- **Regular Audits**: Periodic reviews of compliance with standards
- **Training**: Provide training and resources for developers

### Flexibility

- Standards should be practical and achievable
- Allow exceptions with documented justification
- Review and update standards regularly
- Balance consistency with project-specific needs

---

## Resources

### Internal Resources

- Organization design system documentation
- Internal component library
- Security guidelines and checklists
- Performance benchmarking tools

### External Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [OWASP Security Guidelines](https://owasp.org/www-project-top-ten/)
- [Web.dev Best Practices](https://web.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Note**: These organization-level rules should be adapted and customized based on your specific organization's needs, technologies, and constraints. Regular review and updates ensure these standards remain relevant and effective.

