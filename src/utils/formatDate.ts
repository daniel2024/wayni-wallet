export function formatTransactionDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  if (isToday) {
    return `Today · ${hours}:${minutes}`;
  }

  if (isYesterday) {
    return `Yesterday · ${hours}:${minutes}`;
  }

  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  };

  const formattedDate = date.toLocaleDateString('en-US', options);
  return `${formattedDate} · ${hours}:${minutes}`;
}

export const formatTransferDate = (dateInput: Date | string): string => {
  const date = new Date(dateInput);

  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }


  const monthNames: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];


  const month: string = monthNames[date.getMonth()];
  const day: number = date.getDate();
  const year: number = date.getFullYear();

  return `${month} ${day}, ${year}`;
};


export const formatTimeTransfer = (dateInput: Date | string): string => {
  const date = new Date(dateInput);

  if (isNaN(date.getTime())) {
    return 'Invalid Time';
  }

  const hours: number = date.getHours();
  const minutes: number = date.getMinutes();

  const padZero = (num: number): string => {
    return num < 10 ? `0${num}` : String(num);
  };

  const formattedHours: string = padZero(hours);
  const formattedMinutes: string = padZero(minutes);

  return `${formattedHours}:${formattedMinutes}`;
};