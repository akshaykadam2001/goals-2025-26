import { GetServerSideProps } from 'next';

// 1. Define type of API data
type User = {
  id: number;
  name: string;
};

// 2. Define props type
type UsersPageProps = {
  users: User[];
};

// 3. Component with typed props
export default function Users({ users }: UsersPageProps) {
  return (
    <div>
      <h1>Users List (SSR - TypeScript)</h1>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

// 4. Typed getServerSideProps
export const getServerSideProps: GetServerSideProps<UsersPageProps> = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');

  // 5. Type assertion (important)
  const data: User[] = await res.json();

  return {
    props: {
      users: data,
    },
  };
};