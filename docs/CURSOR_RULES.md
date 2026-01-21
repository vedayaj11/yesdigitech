# Cursor Rules Documentation

This document outlines the comprehensive cursor rules for the YesDigitech App project, covering different hierarchy levels from folder-specific to organization-wide standards.

## Table of Contents

1. [Repository-Level Rules](#repository-level-rules)
2. [Folder-Level Rules](#folder-level-rules)
3. [Organization-Level Rules](#organization-level-rules)
4. [Implementation Guide](#implementation-guide)

---

## Repository-Level Rules

The main `.cursorrules` file at the repository root contains project-wide standards that apply to all code in the repository.

**Location**: `.cursorrules` (repository root)

**Scope**: All files in the repository

**Key Areas Covered**:
- TypeScript and React best practices
- File and folder naming conventions
- Import organization
- Styling guidelines (Tailwind CSS)
- State management patterns
- Error handling
- Performance optimization
- Accessibility requirements
- Testing standards
- Security practices

See `.cursorrules` in the repository root for the complete set of repository-level rules.

---

## Folder-Level Rules

Folder-level rules provide specific guidance for different areas of the codebase. These rules can be placed in `.cursorrules` files within specific directories to override or supplement repository-level rules.

### Available Folder-Level Rule Files

#### `src/components/.cursorrules`
**Purpose**: Rules specific to React component development

**When to Use**: When creating or modifying components in `src/components/`

**Key Guidelines**:
- Component structure and organization
- Props interface patterns
- Component composition best practices
- When to split components
- State management within components
- Component naming conventions

#### `src/services/.cursorrules`
**Purpose**: Rules for API service layer (if services are added)

**When to Use**: When creating or modifying service files

**Key Guidelines**:
- Service function structure
- Error handling patterns
- TypeScript typing for requests/responses
- API endpoint organization
- Async/await patterns

#### `src/hooks/.cursorrules`
**Purpose**: Rules for custom React hooks (if hooks folder is created)

**When to Use**: When creating or modifying custom hooks

**Key Guidelines**:
- Hook naming conventions
- Hook composition patterns
- Dependency array management
- Hook return value structure
- When to create new hooks vs. reusing existing

#### `src/pages/.cursorrules`
**Purpose**: Rules for page-level components

**When to Use**: When creating or modifying page components

**Key Guidelines**:
- Page component structure
- Route organization
- Layout composition
- Page-level state management

#### `src/types/.cursorrules`
**Purpose**: Rules for TypeScript type definitions

**When to Use**: When creating or modifying type definitions

**Key Guidelines**:
- Type vs. interface usage
- Naming conventions for types
- Type organization and grouping
- Shared vs. local types
- Type composition patterns

#### `src/utils/.cursorrules`
**Purpose**: Rules for utility functions

**When to Use**: When creating or modifying utility functions

**Key Guidelines**:
- Pure function principles
- Function naming conventions
- Testing requirements
- Documentation standards
- When to create new utilities vs. using existing

---

## Organization-Level Rules

Organization-level rules define standards that apply across all repositories in the organization. These are typically documented and shared across teams.

### Key Organization Standards

#### 1. Code Quality Standards
- **TypeScript**: Strict type checking where possible
- **Linting**: ESLint configuration consistency
- **Formatting**: Consistent code formatting
- **Testing**: Minimum test coverage requirements
- **Documentation**: Inline documentation standards

#### 2. Security Standards
- **Dependencies**: Regular security audits
- **Authentication**: Consistent auth patterns
- **Authorization**: Role-based access control standards
- **Secrets**: No secrets in code or version control
- **Input Validation**: Always validate user inputs

#### 3. Performance Standards
- **Bundle Size**: Monitor and optimize bundle sizes
- **Lazy Loading**: Lazy load routes and heavy components
- **Image Optimization**: Optimize all images
- **API Efficiency**: Minimize API calls, use caching
- **Core Web Vitals**: Meet performance thresholds

#### 4. Accessibility Standards (WCAG 2.1 AA)
- **Keyboard Navigation**: All interactive elements keyboard accessible
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: Meet minimum contrast ratios
- **Focus Management**: Proper focus handling
- **Testing**: Regular accessibility audits

#### 5. Git and Workflow Standards
- **Branching Strategy**: Feature branch workflow
- **Commit Messages**: Conventional commit format
- **Pull Requests**: Required reviews before merge
- **CI/CD**: Automated testing and deployment
- **Versioning**: Semantic versioning for releases

#### 6. Documentation Standards
- **README**: Comprehensive project README
- **API Docs**: Document all public APIs
- **Component Docs**: Document complex components
- **Changelog**: Maintain changelog for releases
- **Architecture**: Document architectural decisions

#### 7. Design System Standards
- **Component Library**: Maintain consistency
- **Design Tokens**: Consistent spacing, colors, typography
- **Responsive Design**: Mobile-first approach
- **Design Review**: Follow design-to-development guidelines

---

## Implementation Guide

### How to Use Folder-Level Rules

1. **Create folder-specific `.cursorrules` file**:
   ```
   src/components/.cursorrules
   ```

2. **Add folder-specific guidelines** that supplement repository-level rules

3. **Use clear section headers** to organize rules

4. **Reference repository-level rules** when appropriate

### Example: Folder-Level Rules File

```markdown
# Components Folder Rules

This file supplements the repository-level rules with component-specific guidelines.

## Component Structure
- Export components as named exports (not default exports)
- Keep components under 300 lines when possible
- Split complex components into smaller sub-components

## Props Interface
- Always define Props interface above component
- Use descriptive prop names
- Document complex props with JSDoc comments
- Provide default props when appropriate

## Component Composition
- Prefer composition over inheritance
- Extract reusable logic into custom hooks
- Use render props pattern when needed for flexibility
```

### When to Create Folder-Level Rules

Create folder-level rules when:
- You have specific patterns for a particular folder
- You want to enforce folder-specific conventions
- You need to override repository-level rules for a specific area
- Multiple developers are working in the same folder

### Best Practices

1. **Keep it focused**: Folder-level rules should be specific to that folder
2. **Avoid duplication**: Don't repeat repository-level rules unless you're overriding them
3. **Keep it updated**: Update folder-level rules as patterns evolve
4. **Document reasons**: Explain why folder-specific rules differ from repository-level
5. **Review regularly**: Periodically review and update folder-level rules

### Integration with Repository Rules

- **Repository rules** apply globally unless overridden
- **Folder rules** supplement or override repository rules for that folder
- **Organization rules** provide higher-level standards across repositories

### Maintenance

- Review cursor rules quarterly or when major patterns change
- Update rules when adopting new technologies or patterns
- Remove outdated rules that are no longer relevant
- Ensure rules align with actual codebase patterns

---

## Quick Reference

### File Locations
- **Repository Rules**: `.cursorrules` (root)
- **Component Rules**: `src/components/.cursorrules` (optional)
- **Service Rules**: `src/services/.cursorrules` (optional)
- **Hook Rules**: `src/hooks/.cursorrules` (optional)
- **Page Rules**: `src/pages/.cursorrules` (optional)
- **Type Rules**: `src/types/.cursorrules` (optional)
- **Utils Rules**: `src/utils/.cursorrules` (optional)

### When Adding New Code
1. Check repository-level rules (`.cursorrules`)
2. Check folder-level rules if applicable
3. Follow organization-level standards
4. Ensure consistency with existing codebase patterns

### Getting Help
- Review existing similar code in the repository
- Check cursor rules documentation
- Ask team leads for clarification
- Review recent PRs for examples of approved patterns

