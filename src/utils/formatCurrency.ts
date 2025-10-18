export const formatCurrency = (amount: number, currency: string = "$") => {
  debugger
  return `${currency} ${amount.toLocaleString("es-AR")}`;
};

export const formatAmount = (amount: number) => {
  return `${amount.toLocaleString("es-AR")}`;
};