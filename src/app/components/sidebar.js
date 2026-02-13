import {
  Box,
  Flex,
  Text,
  Button,
  Container,
  VStack,
} from "@chakra-ui/react";
import Link from 'next/link'

export default function SideBar() {
  return (
        <Box
          w="250px"
          p={5}
          display={{ base: "none", md: "block" }}
          bg={{ base: "gray.600", _dark: "gray.200" }}
        >
          <VStack align="center" gap={6} fontSize="lg" className="text-white" _dark={{ color: "black" }}>
             <Link href="/dashboard">داشبورد</Link>
             <Link href="/products" >محصولات</Link>
             <Link href="/users">کاربران</Link>
          </VStack>
        </Box>
  )
}
