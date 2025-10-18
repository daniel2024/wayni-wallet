import { Transaction } from "@/types/transaction";
import { useEffect, useState } from "react";

export interface FilterTransfer{
    label: string;
    value: string;
    fn: (item: Transaction) => boolean;
}

interface UseFiltersProps<T> {
    data: T[]
}

interface UseFiltersReturn<T> {
    data: T[];
    setFilter: (keyFilter: string) => void;
    selectFilter: string;
    filters: FilterTransfer[];
}

const getStartOfDay = (date: Date): Date => {
  date.setHours(0, 0, 0, 0);
  return date;
};

const getDaysAgo = (days: number): Date => {
  const date = getStartOfDay(new Date());
  date.setDate(date.getDate() - days + 1);
  return date;
};

const dateFilters =  [
    {
      label: 'Últimos 7 días',
      value: 'last7Days',
      fn: (item: Transaction) => {
        const limitDate = getDaysAgo(7);
        const transferDate = new Date(item.date as string);
        return transferDate.getTime() >= limitDate.getTime();
      }
    },
    {
      label: 'Últimos 30 días',
      value: 'last30Days',
      fn: (item: Transaction) => {
        const limitDate = getDaysAgo(30);
        const transferDate = new Date(item.date as string);
        return transferDate.getTime() >= limitDate.getTime();
      }
    },
    {
      label: 'Este Año',
      value: 'thisYear',
      fn: (item: Transaction) => {
        const currentYear = new Date().getFullYear();
        const transferDate = new Date(item.date as string);
        return transferDate.getFullYear() === currentYear;
      }
    },
  ];


const useFilters = <T>({ data }: UseFiltersProps<T>): UseFiltersReturn<T> => {
    const [selectFilter, setSelectFilter] = useState('');
    const [dataFilter, setDataFilter] = useState(data);

    useEffect(() => {
 
        const filter = dateFilters.find(f => f.value === selectFilter);

        if (filter) {
            const filteredData = data.filter(filter.fn as  (item: T ) => boolean);
            setDataFilter(filteredData);
        } else {
            setDataFilter(data);
        }

    }, [data, selectFilter]);
    return { data: dataFilter, setFilter: setSelectFilter, selectFilter, filters:dateFilters };
}

export default useFilters;