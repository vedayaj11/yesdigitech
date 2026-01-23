# Contributor Process Guidelines

This document outlines the required process for all contributors to this project, ensuring clarity, traceability, and high-quality contributions.

---

## 1. Requirement Document Preparation

- **Start by creating a requirement document** using the template in `docs/feature_docs/REQUIREMENT_TEMPLATE.md`.
- **Location:**
  - Create a new folder for your requirement under `docs/feature_docs/` named as `REQ-<id>-<short-title>/` (e.g., `REQ-123-websocket-reconnect`).
  - Place your filled requirement document as `requirement.md` in this folder.
- **Approval:**
  - The requirement document must be reviewed and approved by the team before any development begins.

### 1.1 Design-to-Development Requirements

For UI/UX features that involve Figma designs:

- **Design Analysis**: Follow the comprehensive guidelines in `docs/DESIGN_TO_DEVELOPMENT_GUIDELINES.md`
- **Asset Extraction**: Use the Figma MCP server setup and asset extraction workflow outlined in the guidelines
- **Component Planning**: Create a component hierarchy based on the design analysis
- **Technical Specifications**: Include framework selection, styling approach, and asset management strategy in your requirement document

## 2. Development Process

- **Branching:**
  - Create a new branch using the convention: `<user-name>/<type-of-commit>/<REQ-id>-<short-title>`
    - Example: `john/feature/REQ-123-websocket-reconnect`
- **Implementation:**
  - Develop the feature or fix as per the approved requirement.
  - Keep your changes focused and atomic.

### 2.1 UI/UX Development Process

For design-based features, follow the structured approach:

#### Phase 1: Setup & Analysis
1. Extract Figma design data using MCP server
2. Download all required assets (images, icons, fonts)
3. Set up project structure following component architecture guidelines
4. Configure build tools (Tailwind CSS, TypeScript, etc.)

#### Phase 2: Layout Implementation
1. Create layout components (Header, Sidebar, Footer, etc.)
2. Implement navigation structure
3. Set up routing (if needed)
4. Add responsive breakpoints

#### Phase 3: Component Development
1. Build UI components following the component template patterns
2. Implement interactive elements with proper TypeScript interfaces
3. Add form handling and validation
4. Integrate animations and micro-interactions

#### Phase 4: Content Integration
1. Add real content and data
2. Implement data fetching and state management
3. Add error handling and loading states
4. Optimize performance and bundle size

#### Phase 5: Testing & Deployment
1. Cross-browser testing
2. Performance optimization
3. Build for production
4. Deploy to hosting platform

**Reference**: See `docs/DESIGN_TO_DEVELOPMENT_GUIDELINES.md` for detailed implementation patterns and best practices.

## 3. Committing Changes

- **Follow the commit guidelines in `docs/COMMIT_GUIDELINES.md`.**
- **Reference the requirement:**
  - Mention the requirement ID in your commit messages (e.g., `Implements REQ-123: Add reconnect logic`).
- **Unit testing is mandatory before every commit.**
- **Stage only the files you have changed.**

### 3.1 UI/UX Development Commit Guidelines

For design-based features, ensure your commits include:

- **Asset Management**: Properly organized assets in `public/assets/` directory
- **Component Structure**: Well-structured TypeScript components with proper interfaces
- **Styling Implementation**: Tailwind CSS classes following design token system
- **Responsive Design**: Mobile-first approach with proper breakpoints
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **Performance**: Optimized images, efficient component rendering

**Common Commit Patterns**:
```bash
# Asset extraction
git commit -m "REQ-123: Extract and organize Figma assets"

# Component development
git commit -m "REQ-123: Implement Hero component with responsive design"

# Styling implementation
git commit -m "REQ-123: Add Tailwind configuration and design tokens"

# Bug fixes
git commit -m "REQ-123: Fix asset loading and PostCSS configuration"
```

## 4. Raising a Pull Request

- **PR Description:**
  - Use the PR template in your requirement folder (copy from `docs/feature_docs/PR_TEMPLATE.md` if needed).
  - Save the PR description as `pr_description.md` in the same requirement folder.
  - Reference the requirement document in your PR description (e.g., "See requirement: `docs/feature_docs/REQ-123-websocket-reconnect/requirement.md`").
- **Review:**
  - PR must be reviewed and approved by at least one other team member before merging.

### 4.1 UI/UX Development PR Requirements

For design-based features, include in your PR description:

- **Design Fidelity**: Screenshots comparing Figma design vs implementation
- **Asset Organization**: Documentation of asset structure and optimization
- **Component Architecture**: Overview of component hierarchy and reusability
- **Responsive Testing**: Evidence of testing across different screen sizes
- **Performance Metrics**: Bundle size impact, image optimization results
- **Accessibility Compliance**: Testing results for screen readers and keyboard navigation
- **Cross-Browser Testing**: Compatibility testing results

**PR Description Template for UI Features**:
```markdown
## Design Implementation: [Feature Name]

### Design Reference
- Figma URL: [Link to design]
- Design Analysis: [Reference to analysis document]

### Implementation Details
- **Components Created**: [List of components]
- **Assets Extracted**: [Asset organization]
- **Styling Approach**: [Tailwind configuration, design tokens]
- **Responsive Design**: [Breakpoints and mobile optimization]

### Testing
- [ ] Cross-browser compatibility
- [ ] Mobile responsiveness
- [ ] Accessibility compliance
- [ ] Performance optimization

### Screenshots
[Before/After comparison with Figma design]
```

## 5. Organizing Files

- **All artifacts related to a requirement should be in the same folder:**
  - `docs/feature_docs/REQ-<id>-<short-title>/`
    - `requirement.md` (the requirement document)
    - `pr_description.md` (the PR description)
    - Any related design diagrams, notes, or supporting files

### 5.1 UI/UX Development File Organization

For design-based features, organize files as follows:

```
docs/feature_docs/REQ-<id>-<short-title>/
├── requirement.md                    # Main requirement document
├── pr_description.md                 # PR description
├── design-analysis.md                # Detailed Figma design analysis
├── component-architecture.md         # Component hierarchy and structure
├── asset-inventory.md                # List of extracted assets
├── screenshots/                      # Design vs implementation comparisons
│   ├── figma-design.png
│   ├── implementation-desktop.png
│   ├── implementation-mobile.png
│   └── responsive-breakpoints.png
└── testing-results.md               # Cross-browser and accessibility testing
```

**Additional Files for UI Features**:
- `design-tokens.json` - Extracted color palette, typography, spacing
- `component-specifications.md` - Detailed component props and behavior
- `accessibility-checklist.md` - A11y testing results and compliance
- `performance-metrics.md` - Bundle size, load times, optimization results

## 6. Example Workflow

### 6.1 Standard Feature Workflow

```bash
# 1. Prepare requirement doc and get approval
mkdir -p docs/feature_docs/REQ-123-websocket-reconnect
cp docs/feature_docs/REQUIREMENT_TEMPLATE.md docs/feature_docs/REQ-123-websocket-reconnect/requirement.md
# (Fill out and get approval)

# 2. Create branch
git checkout -b john/feature/REQ-123-websocket-reconnect

# 3. Develop, test, and commit
# (Make changes, run tests, commit with reference to REQ-123)

# 4. Prepare PR description
cp docs/feature_docs/PR_TEMPLATE.md docs/feature_docs/REQ-123-websocket-reconnect/pr_description.md
# (Fill out PR description)

# 5. Raise PR referencing the requirement doc
# (Use the PR description file and reference the requirement doc path)
```

### 6.2 UI/UX Development Workflow

```bash
# 1. Design Analysis and Requirement Preparation
mkdir -p docs/feature_docs/REQ-124-portfolio-website
cp docs/feature_docs/REQUIREMENT_TEMPLATE.md docs/feature_docs/REQ-124-portfolio-website/requirement.md

# Create design analysis document
cat > docs/feature_docs/REQ-124-portfolio-website/design-analysis.md << EOF
# Design Analysis: Portfolio Website

## Figma Design Analysis
- **Design URL**: https://www.figma.com/design/...
- **Layout Structure**: [Analysis details]
- **Visual Elements**: [Color palette, typography, etc.]
- **Interactive Elements**: [Buttons, forms, navigation]
- **Asset Requirements**: [Images, icons, fonts needed]

## Technical Recommendations
- **Framework**: React + TypeScript
- **Styling**: Tailwind CSS
- **Asset Management**: Static assets in public/assets/
EOF

# 2. Asset Extraction and Project Setup
# Extract Figma assets using MCP server
# Set up React project with Tailwind CSS
# Configure TypeScript and build tools

# 3. Create branch and start development
git checkout -b jane/feature/REQ-124-portfolio-website

# 4. Implement components following design guidelines
# Phase 1: Layout components (Header, Sidebar, Footer)
# Phase 2: Content components (Hero, About, Contact)
# Phase 3: Interactive elements and animations
# Phase 4: Responsive design and optimization

# 5. Document implementation
cat > docs/feature_docs/REQ-124-portfolio-website/component-architecture.md << EOF
# Component Architecture

## Layout Components
- Layout.tsx - Main layout wrapper
- Header.tsx - Navigation header
- Sidebar.tsx - Left navigation sidebar
- Footer.tsx - Page footer

## Content Components
- Hero.tsx - Hero section with profile
- About.tsx - About section
- Contact.tsx - Contact form and info

## UI Components
- Button.tsx - Reusable button component
- Card.tsx - Content card wrapper
EOF

# 6. Testing and Documentation
# Cross-browser testing
# Accessibility testing
# Performance optimization
# Screenshot comparisons

# 7. Prepare PR with comprehensive documentation
cp docs/feature_docs/PR_TEMPLATE.md docs/feature_docs/REQ-124-portfolio-website/pr_description.md
# Fill out PR description with design fidelity, testing results, etc.

# 8. Raise PR with all supporting documentation
```

**Key Differences for UI Development**:
- Additional design analysis phase
- Asset extraction and organization
- Component architecture planning
- Design fidelity verification
- Comprehensive testing documentation

---

**Following this process ensures every change is well-documented, reviewed, and traceable from requirement to implementation.**
