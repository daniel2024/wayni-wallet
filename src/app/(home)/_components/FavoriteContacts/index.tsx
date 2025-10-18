import { useFrequentUserQuery } from '@/hooks/query/useUSerQuery';
import { User } from '@/types/user'
import React from 'react'
import FavoriteContactsSkeleton from '../FavoriteSkeleton';
import ContactAvatar from './ContactAvatar';
import { useWalletStore } from '@/components/providers/WalletProvider';


const FavoriteContacts = () => {

    const { data: contacts = [], isLoading } = useFrequentUserQuery();

    const setDestinationUser = useWalletStore(state => state.setDestinationUser);
    const handleSendToContact = (contact: User) => setDestinationUser(contact); 

    if (isLoading) {
        return <FavoriteContactsSkeleton />
    }
    return (
        <div className='flex flex-row gap-[12px] no-scrollbar overflow-x-auto scroll-smooth w-full '>
            {contacts?.map((contact: User) => (
                <ContactAvatar key={contact.id} contact={contact} onSelect={handleSendToContact} />
            ))}
        </div>
    )
}

export default FavoriteContacts