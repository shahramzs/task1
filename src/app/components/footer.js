 import { Box, Flex, Text, Button, Container } from "@chakra-ui/react";

 export default function Footer() {
    return(
<Box bg="gray.800" color="white" py={1}>
        <Flex direction="column" align="center">
          <Text>© 2026 All rights reserved</Text>
          <Text fontSize="sm" color="gray.400">
            ساخته شده با Chakra UI ❤️
          </Text>
        </Flex>
      </Box>
    )
 }

 
 