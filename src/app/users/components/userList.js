import { SimpleGrid } from "@chakra-ui/react";
import { UserCard } from "./userCard";

export default function UserList({ users }) {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={6}>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </SimpleGrid>
  );
}