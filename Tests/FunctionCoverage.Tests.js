import {FunctionCoverage, FunctionData} from "@cedx/lcov";

/**
 * Tests the features of the {@link FunctionCoverage} class.
 */
describe("FunctionCoverage", () => {
	context("toString()", () => {
		it("should return a format like 'FNF:<found>\\nFNH:<hit>'", () => {
			String(new FunctionCoverage).should.equal("FNF:0\nFNH:0");

			const data = new FunctionData({executionCount: 3, functionName: "main", lineNumber: 127});
			String(new FunctionCoverage({data: [data], found: 23, hit: 11})).should.equal(`${data}\nFNF:23\nFNH:11`);
		});
	});
});

/**
 * Tests the features of the {@link FunctionData} class.
 */
describe("FunctionData", () => {
	context("toString()", () => {
		it("should return a format like 'FN:<lineNumber>,<functionName>\\nFNDA:<executionCount>,<functionName>'", () => {
			String(new FunctionData).should.equal("FN:0,\nFNDA:0,");
			String(new FunctionData({executionCount: 3, functionName: "main", lineNumber: 127})).should.equal("FN:127,main\nFNDA:3,main");
		});
	});
});
