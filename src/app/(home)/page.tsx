'use client';
import MobileNavBar from '@/components/common/MobileNavBar'
import FavoriteContacts from './_components/FavoriteContacts';
import TransactionList from './_components/TransactionList';
import HeaderHome from './_components/HeaderHomer';

export default function Home() {

  return (
    <div className=" relative h-screen flex flex-col overflow-hidden ">
      <div className='flex flex-col mt-[24px] px-[20px]'>
        <HeaderHome/>
      </div>
      <main className="pt-[24px] px-[10px] bg-white rounded-t-[40px]  relative  top-[40px] h-[calc(100%-200px)] gap-[32px] flex flex-col ">
        <div className='flex flex-col gap-[24px] items-center '>

          <h3 className='text-[#121212] text-[20px] font-bold'> Send Again </h3>
          <FavoriteContacts />

        </div>
        <div className='flex flex-col gap-[24px] items-center overflow-hidden'>
          <h3 className='text-[#121212] text-[20px] font-bold'> Lastest Transaction </h3>

          <TransactionList />

        </div>

      </main>
      <footer className="fixed bottom-0 w-full border-t-2 border-gray-nav">
        <MobileNavBar />
      </footer>
    </div>
  );
}
