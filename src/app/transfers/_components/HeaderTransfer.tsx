import Icon from '@/components/common/Icon'
import React, { useState } from 'react'
import FilterDropdownContent from './FilterDropdownContent';
import { FilterTransfer } from '../hooks/useFilters';

interface HeaderTransferProps {
    onFilterSelect: (filterValue: string) => void;
    filters: FilterTransfer[];
}

const HeaderTransfer = ({ filters, onFilterSelect }: HeaderTransferProps) => {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(prev => !prev);
    };
    return (
        <div className='flex flex-row justify-between pr-[20px]'>
            <h3 className='text-[20px] font-bold'>Latest Transfer</h3>
            <button onClick={toggleDropdown}>
                <Icon icon='calendar' size={'28px'} />
            </button>

            {isDropdownOpen && (
                <div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 p-2"
                    style={{ right: '20px' }}
                >
                    <FilterDropdownContent
                        filters={filters}
                        onFilterSelect={onFilterSelect}
                        onClose={() => setIsDropdownOpen(false)}
                    />
                </div>
            )}
        </div>
    )
}

export default HeaderTransfer