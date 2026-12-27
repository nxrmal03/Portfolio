export interface Returns {
	invested: number;
	value: number;
	returns: number;
}

const result = (invested: number, value: number): Returns => ({ invested, value, returns: value - invested });

/** Monthly contribution at the start of each month, compounded monthly. */
export function sip(monthly: number, annualRate: number, months: number): Returns {
	const i = annualRate / 12;
	const value = i === 0 ? monthly * months : monthly * (((1 + i) ** months - 1) / i) * (1 + i);
	return result(monthly * months, value);
}

/** One amount, compounded yearly. */
export function lumpSum(principal: number, annualRate: number, years: number): Returns {
	return result(principal, principal * (1 + annualRate) ** years);
}

export const rupees = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
