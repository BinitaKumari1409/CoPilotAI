# CostPilotAI - Testing Documentation

## 1. Testing Overview

This document describes the test cases used to check the CostPilotAI application.

## 2. Manual Test Cases

| Test ID | Test Scenario              | Expected Result                 |
| ------- | -------------------------- | ------------------------------- |
| TC01    | Open the application       | Application loads successfully  |
| TC02    | Enter workload details     | Input values are accepted       |
| TC03    | Select AI provider         | Available models are displayed  |
| TC04    | Add multiple workloads     | Multiple workload forms appear  |
| TC05    | Remove a workload          | Selected workload is removed    |
| TC06    | Save all workloads         | Workload data is saved          |
| TC07    | Calculate monthly cost     | Current cost is displayed       |
| TC08    | Calculate optimized cost   | Optimized cost is displayed     |
| TC09    | View model recommendations | Top 3 recommendations appear    |
| TC10    | View savings chart         | Cost comparison chart appears   |
| TC11    | Refresh the application    | Saved workload data is restored |

## 3. Calculation Testing

Check the following:

- Input token cost calculation.
- Output token cost calculation.
- Prompt caching savings.
- Monthly cost calculation.
- Yearly savings calculation.
- Multiple workload cost calculation.

## 4. Error Testing

- Check behavior when input values are zero.
- Check invalid or missing input values.
- Check unsupported model selection.
- Check browser console for errors.
- Check missing or incorrect imports.

## 5. Testing Status

Test cases should be executed manually in the browser.

Record the actual result and Pass/Fail status after testing.

## 6. Future Testing Improvements

- Add automated unit tests.
- Add React component tests.
- Add API integration tests.
- Add input validation tests.
- Add end-to-end testing.

## 7. Conclusion

Testing helps identify errors and improve the reliability of the CostPilotAI application.
