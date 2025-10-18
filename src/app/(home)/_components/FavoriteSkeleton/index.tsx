
const FavoriteContactsSkeleton = () => {
  return (
    <div className="flex flex-row gap-[12px] overflow-x-auto no-scrollbar w-full scroll-smooth">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={`contact-skeleton-${index}`}
          className="flex-none flex flex-col gap-[16px] justify-center items-center w-[80px]"
        >
          <div className="w-[65px] h-[65px] rounded-full bg-gray-200 animate-pulse" />
          <div className="h-[12px] w-[40px] bg-gray-200 rounded animate-pulse" />
        </div>
      ))}
    </div>
  )
}

export default FavoriteContactsSkeleton