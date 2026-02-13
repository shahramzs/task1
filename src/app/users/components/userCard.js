import {
  Box,
  Image,
  Text,
  Badge,
  Stack,
  Flex,
} from "@chakra-ui/react";

export function UserCard({ user }) {
  return (
    <Box
      borderWidth="1px"
      borderRadius="xl"
      overflow="hidden"
      p={4}
      shadow="md"
      _hover={{ shadow: "xl" }}
      transition="0.3s"
    >
      {/* 🖼️ Avatar */}
      <Flex justify="center" mb={3}>
        <Image
          src={user.image}
          alt={user.firstName}
          borderRadius="full"
          boxSize="80px"
        />
      </Flex>

      {/* 👤 Name */}
      <Text fontWeight="bold" fontSize="lg" textAlign="center" className="text-black" _dark={{ color: "white" }}>
        {user.firstName} {user.lastName}
      </Text>

      {/* username */}
      <Text fontSize="sm" color="gray.500" textAlign="center" className="text-black" _dark={{ color: "white" }}>
        @{user.username}
      </Text>

      {/* 📧 Email */}
      <Text fontSize="sm" mt={2} className="text-black" _dark={{ color: "white" }}>
        📧 {user.email}
      </Text>

      {/* 📍 Address */}
      <Text fontSize="sm" className="text-black" _dark={{ color: "white" }}>
        📍 {user.address.city}, {user.address.state}
      </Text>

      {/* 🏢 Company */}
      <Text fontSize="sm" className="text-black" _dark={{ color: "white" }}>
        🏢 {user.company.name}
      </Text>

      {/* 🧑‍💼 Role */}
      <Flex mt={2} justify="space-between" align="center">
        <Badge colorScheme={user.role === "admin" ? "red" : "blue"}>
          {user.role}
        </Badge>

        <Text fontSize="sm" className="text-black" _dark={{ color: "white" }}>🎂 {user.age}</Text>
      </Flex>
    </Box>
  );
}