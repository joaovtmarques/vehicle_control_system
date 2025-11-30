export function getDetranLicensingDeadline(plateLastDigit: string): {
  month: number;
  description: string;
} {
  const calendar: { [key: string]: { month: number; description: string } } = {
    "1": { month: 4, description: "Abril" },
    "2": { month: 5, description: "Maio" },
    "3": { month: 6, description: "Junho" },
    "4": { month: 7, description: "Julho" },
    "5": { month: 8, description: "Agosto" },
    "6": { month: 9, description: "Setembro" },
    "7": { month: 10, description: "Outubro" },
    "8": { month: 11, description: "Novembro" },
    "9": { month: 12, description: "Dezembro" },
    "0": { month: 1, description: "Janeiro" },
  };

  return calendar[plateLastDigit] || { month: 1, description: "Janeiro" };
}

export function validateLicensingYear(
  plateLastDigit: string,
  year: number
): boolean {
  const currentYear = new Date().getFullYear();
  const deadline = getDetranLicensingDeadline(plateLastDigit);
  const currentMonth = new Date().getMonth() + 1;

  if (year < currentYear) return false;
  if (year === currentYear && currentMonth > deadline.month) return false;

  return true;
}
