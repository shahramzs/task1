import {
  Box,
  Image,
  Text,
  Badge,
  Stack,
  Flex,
} from "@chakra-ui/react";

export function ProductCard({ product }) {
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
      {/* 🖼️ Image */}
      <Image
        src={product.thumbnail}
        alt={product.title}
        borderRadius="lg"
        mb={3}
      />

      {/* 🏷️ Title */}
      <Text fontWeight="bold" fontSize="lg" noOfLines={1} className="text-black" _dark={{ color: "white" }}>
        {product.title}
      </Text>

      {/* 🏷️ Brand */}
      <Text fontSize="sm" color="gray.500" className="text-black" _dark={{ color: "white" }}>
        {product.brand}
      </Text>

      {/* 💲 Price + Discount */}
      <Flex mt={2} align="center" justify="space-between">
        <Text fontWeight="bold" color="green.500" className="text-black" _dark={{ color: "white" }}>
          ${product.price}
        </Text>

        <Badge colorScheme="red">
          -{product.discountPercentage}%
        </Badge>
      </Flex>

      {/* ⭐ Rating */}
      <Text mt={2} fontSize="sm" className="text-black" _dark={{ color: "white" }}>
        ⭐ {product.rating}
      </Text>

      {/* 📦 Availability */}
      <Badge
        mt={2}
        colorScheme={
          product.availabilityStatus === "In Stock"
            ? "green"
            : "red"
        }
      >
        {product.availabilityStatus}
      </Badge>
    </Box>
  );
}