import { User, UserApi as RandomUser } from '@/types/user';
import axios from 'axios';

const RANDOM_USER_API_URL = 'https://randomuser.me/api/?nat=US';

function mapRandomUserToUser(randomUser: RandomUser): User {
  return {
    id: randomUser.id.value,
    name: {
      first: randomUser.name.first,
      last: randomUser.name.last,
    },
    email: randomUser.email,
    phone: randomUser.phone,
    picture: randomUser.picture,
    location: {
       street: {
        number: randomUser.location.street.number,
        name: randomUser.location.street.name,
      },
      city: randomUser.location.city,
      state: randomUser.location.state,
      country: randomUser.location.country,
      postcode: randomUser.location.postcode as string,
    },
  };
}

export async function getFrequentUsers
(results: number = 10) {
  try {
    const response = await axios.get(RANDOM_USER_API_URL, {
      params: { results },
    });
    return response.data?.results?.map(mapRandomUserToUser);
  } catch (error) {
    throw new Error('Error getting frequent users');
  }
}


export async function getUserProfile
(): Promise<User> {
  try {
    const response = await axios.get(RANDOM_USER_API_URL, {
      params: { results : 1 },
    });
    return mapRandomUserToUser(response.data?.results?.[0]);
  } catch (error) {
    throw new Error('Error getting user profile');
  }
}
