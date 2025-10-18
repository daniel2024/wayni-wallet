import { useQuery } from '@tanstack/react-query';
import { getFrequentUsers, getUserProfile } from '@/services/userService';

export function useUserProfileQuery() {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: () => getUserProfile(),
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    
  });
}


export function useFrequentUserQuery() {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: () => getFrequentUsers(),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
