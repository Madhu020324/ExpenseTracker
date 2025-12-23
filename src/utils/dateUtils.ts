export const getCurrentMonth = (): string => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
};

export const getTodayDateString = (): string => {
    return new Date().toISOString().split('T')[0];
};
