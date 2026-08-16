# Test plan

## Current state
- No git repo found (all commands return exit code 128)
- Need to identify "changed code" for testing
- Will inspect all source files and existing tests to find what needs additional coverage

## Test strategy
1. Review all source modules for untested code paths
2. Review existing tests for coverage gaps
3. Write tests for highest-risk uncovered areas
4. Run tests and report

## Priority modules to test
- src/lib/utils.ts - utility functions
- src/lib/types.ts - type definitions (data integrity)
- src/mock/data.ts - mock data integrity
- src/context/AuthContext.tsx - auth security
- All UI components with complex logic
- Integration points
