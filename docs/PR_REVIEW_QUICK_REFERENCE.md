# PR Review Quick Reference Guide

## Quick Review Workflow

### 1. Setup Environment

```bash
gh pr checkout <PR_NUMBER>
source venv/bin/activate
export PYTHONPATH=/path/to/llm-chatbot
```

### 2. Review Requirements

- Read `docs/feature_docs/REQ-XX-<feature-name>/requirement.md`
- Review PR description
- Understand scope and objectives

### 2.1 UI/UX Features Additional Review

- Review `design-analysis.md` for Figma design breakdown
- Check `component-architecture.md` for component structure
- Verify `asset-inventory.md` for extracted assets
- Review design fidelity screenshots

### 3. Test Implementation

```bash
# Test basic functionality
python -c "from src.chat_service.fastapi_server.app import create_app; app = create_app(); print('App created successfully')"

# Test specific endpoints
python -c "from src.chat_service.fastapi_server.app import create_app; from fastapi.testclient import TestClient; app = create_app(); client = TestClient(app); response = client.get('/health/'); print(f'Health status: {response.status_code}')"

# Run tests
pytest tests/
```

### 3.1 UI/UX Testing

```bash
# Start development server
npm start

# Build for production
npm run build

# Test responsive design
# Open browser and test at different screen sizes

# Test accessibility
# Use browser dev tools accessibility tab
# Test keyboard navigation
# Test with screen reader

# Cross-browser testing
# Test in Chrome, Firefox, Safari, Edge
```

### 4. Submit Review

```bash
# Approve
gh pr review <PR_NUMBER> --body "Review comments..." --approve

# Request changes
gh pr review <PR_NUMBER> --body "Review comments..." --request-changes

# Comment only
gh pr review <PR_NUMBER> --body "Review comments..."
```

## Review Criteria Checklist

### ✅ Functional Requirements

- [ ] Meets all specified requirements
- [ ] All features implemented
- [ ] Proper integration with existing systems
- [ ] Comprehensive error handling
- [ ] Performance requirements met

### ✅ Code Quality

- [ ] Follows project standards
- [ ] Proper error handling
- [ ] Good documentation
- [ ] Type hints present
- [ ] Comprehensive test coverage

### ✅ UI/UX Quality (for design-based features)

- [ ] Design fidelity to Figma
- [ ] Component architecture follows guidelines
- [ ] Responsive design implemented
- [ ] Accessibility compliance verified
- [ ] Asset optimization completed
- [ ] Cross-browser compatibility tested
- [ ] Performance optimization implemented

### ✅ Testing

- [ ] All tests pass
- [ ] Manual testing completed
- [ ] Performance verified
- [ ] Integration tested

## Common Issues to Check

### Critical Issues (Block Approval)

- Security vulnerabilities
- Breaking changes
- Major bugs
- Missing error handling
- Performance issues
- **Design inconsistencies with Figma**
- **Missing accessibility features**
- **Unoptimized assets**

### Major Issues (Should Fix)

- Incomplete implementation
- Poor integration
- Missing tests
- Documentation gaps
- **Poor responsive design**
- **Component structure not following guidelines**
- **Missing TypeScript interfaces**

### Minor Issues (Nice to Have)

- Code style improvements
- Documentation enhancements
- Future optimizations
- **Additional animations**
- **Enhanced accessibility features**

## Review Comment Templates

### Critical Issue Template

```markdown
## **🚨 Critical Issue: [Issue Title]**

**Problem:** [Clear description]
**Files Affected:** [List files and line numbers]
**Expected Behavior:** [What should happen]
**Impact:** [Why this is critical]

**Must be fixed before approval.**
```

### Major Issue Template

```markdown
## **⚠️ Major Issue: [Issue Title]**

**Problem:** [Clear description]
**Files Affected:** [List files and line numbers]
**Expected Behavior:** [What should happen]
**Suggested Solution:** [Optional guidance]

**Should be addressed before approval.**
```

### Minor Issue Template

```markdown
## **💡 Minor Issue: [Issue Title]**

**Suggestion:** [Clear description]
**Files Affected:** [List files and line numbers]
**Benefit:** [Why this improvement helps]

**Can be addressed in follow-up PRs.**
```

## Approval Templates

### Excellent Implementation (9-10/10)

```markdown
## **✅ PR Review: APPROVED**

### **Overall Assessment: EXCELLENT**
This PR successfully implements [feature] as specified in [REQ-XX].

### **✅ Strengths:**
- [List key strengths]
- [Integration quality]
- [Performance characteristics]

### **✅ Verification Results:**
- [Test results]
- [Performance metrics]

### **🚀 Final Recommendation:**
**APPROVE** - Excellent implementation.

**Score: X/10** - [Rating description]
```

### Good Implementation (8-8.9/10)

```markdown
## **✅ PR Review: APPROVED**

### **Overall Assessment: GOOD**
This PR implements [feature] with minor improvements needed.

### **✅ Strengths:**
- [List key strengths]

### **📝 Minor Suggestions:**
- [List minor improvements]

### **🚀 Final Recommendation:**
**APPROVE** - Good implementation with minor suggestions.

**Score: X/10** - [Rating description]
```

### Changes Requested

```markdown
## **⚠️ PR Review: CHANGES REQUESTED**

### **Critical Issues to Address:**
[Use critical issue templates above]

### **Testing Required:**
- [List specific tests needed]

### **Next Steps:**
1. Address all critical issues
2. Re-run tests
3. Request re-review

### **Score: X/10** - [Rating with explanation]
```

## Review Score Guide

- **10/10**: Perfect implementation, no issues
- **9-9.5/10**: Excellent with minor suggestions
- **8-8.9/10**: Good with some improvements needed
- **7-7.9/10**: Acceptable with major improvements needed
- **<7/10**: Needs significant work before approval

## Key Principles

1. **Be Specific**: Point to exact line numbers and provide clear examples
2. **Be Constructive**: Focus on the code, not the person
3. **Be Consistent**: Use consistent formatting and structure
4. **Don't Fix Code**: Identify issues as comments, let developer fix them
5. **Test Everything**: Always verify functionality manually
6. **Document Issues**: Provide clear explanations for all issues

## Common Testing Commands

```bash
# Test FastAPI app creation
python -c "from src.chat_service.fastapi_server.app import create_app; app = create_app(); print('✅ App created successfully')"

# Test health endpoints
python -c "from src.chat_service.fastapi_server.app import create_app; from fastapi.testclient import TestClient; app = create_app(); client = TestClient(app); print('Health:', client.get('/health/').status_code)"

# Test specific endpoints
python -c "from src.chat_service.fastapi_server.app import create_app; from fastapi.testclient import TestClient; app = create_app(); client = TestClient(app); response = client.post('/api/v1/conversations/', json={'client_id': 'test'}); print('Create conv:', response.status_code)"

# Run all tests
pytest

# Run specific test file
pytest tests/endpoints/test_feature.py

# Run with coverage
pytest --cov=src/chat_service
```

## Quick Reference Commands

```bash
# Checkout PR
gh pr checkout <PR_NUMBER>

# View PR details
gh pr view <PR_NUMBER>

# List PRs
gh pr list

# Submit review
gh pr review <PR_NUMBER> --body "..." --approve
gh pr review <PR_NUMBER> --body "..." --request-changes
gh pr review <PR_NUMBER> --body "..."

# Check PR status
gh pr checks <PR_NUMBER>
```

---

**Remember:** Always test the implementation manually and provide specific, constructive feedback. The goal is to help developers improve their code while maintaining project standards.
