const TestFramework = {
    tests: [],
    test: function(name, fn) { this.tests.push({ name, fn }); },
    assertTrue: function(condition, message) { if (!condition) throw new Error(message); },
    assertFalse: function(condition, message) { if (condition) throw new Error(message); },
    assertEquals: function(expected, actual, message) { if (expected != actual) throw new Error(message); },
    assertStrictEqual: function(expected, actual, message) { if (expected !== actual) throw new Error(message); },
    runTests: function() {
        let passed = 0; let failed = 0;
        this.tests.forEach(test => {
            try { test.fn(); console.log(`[PASS] ${test.name}`); passed++; } 
            catch (error) { console.error(`[FAIL] ${test.name}: ${error.message}`); failed++; }
        });
        console.log(`\nTestes: ${passed} passaram, ${failed} falharam`);
    }
};
window.TestFramework = TestFramework;