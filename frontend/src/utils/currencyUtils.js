export const USD_TO_INR_RATE = 83;

export const formatINR = (usdAmount) => {
    const inrValue = Math.round(usdAmount * USD_TO_INR_RATE);
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(inrValue);
};
