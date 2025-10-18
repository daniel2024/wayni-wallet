import React from 'react'
import Icon from '../Icon';

interface HeaderBackProps {
    title: string;
    onBack: () => void;
}


const HeaderBack = ({ onBack, title }: HeaderBackProps) => {
    return (
        <div className='relative flex items-center justify-center bg-primary text-white'>
            <button onClick={onBack} className='absolute left-4 flex items-center justify-center'>
                <Icon icon='arrow-left' size={'18px'}/>
            </button>
            <h3 className='text-[20px] font-bold'>{title}</h3>
        </div>
    )
}

export default HeaderBack