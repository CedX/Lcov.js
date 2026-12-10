import {LineCoverage, LineData} from "@cedx/lcov";

/**
 * Tests the features of the {@link LineCoverage} class.
 */
describe("LineCoverage", () => {
	context("toString()", () => {
		it("should return a format like 'LF:<found>\\nLH:<hit>'", () => {
			String(new LineCoverage).should.equal("LF:0\nLH:0");

			const data = new LineData({executionCount: 3, lineNumber: 127});
			String(new LineCoverage({data: [data], found: 23, hit: 11})).should.equal(`${data}\nLF:23\nLH:11`);
		});
	});
});

/**
 * Tests the features of the {@link LineData} class.
 */
describe("LineData", () => {
	context("toString()", () => {
		it("should return a format like 'DA:<lineNumber>,<executionCount>[,<checksum>]'", () => {
			String(new LineData).should.equal("DA:0,0");

			const data = new LineData({checksum: "ed076287532e86365e841e92bfc50d8c", executionCount: 3, lineNumber: 127});
			String(data).should.equal("DA:127,3,ed076287532e86365e841e92bfc50d8c");
		});
	});
});
