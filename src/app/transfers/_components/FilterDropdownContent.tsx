import React from 'react';
import { FilterTransfer } from '../hooks/useFilters';


interface FilterDropdownContentProps {
    filters: FilterTransfer[];
    onFilterSelect: (filterValue: string) => void;
    onClose: () => void;
}

const FilterDropdownContent = ({ filters, onFilterSelect, onClose }: FilterDropdownContentProps) => {

    const handleFilterClick = (filterValue: string) => {
        onFilterSelect(filterValue);
        onClose();
    };

    return (
        <div className="flex flex-col space-y-1">
            <h4 className="text-xs font-semibold text-gray-500 uppercase px-2 pt-1 pb-2 border-b">Filter By</h4>

            {filters.map((filter) => (
                <button
                    key={filter.value}
                    onClick={() => handleFilterClick(filter.value)}
                    className="text-left text-sm text-gray-700 p-2 rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-150"
                >
                    {filter.label}
                </button>
            ))}

            <button
                onClick={() => handleFilterClick('')}
                className="text-left text-sm text-gray-700 p-2  rounded-md hover:bg-gray-100 transition-colors duration-150"
            >
                Show All
            </button>
        </div>
    );
};

export default FilterDropdownContent;