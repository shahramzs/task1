import { Box, Flex, Text, Button, Container } from "@chakra-ui/react";
import { ColorModeButton } from "@/components/ui/color-mode"

export default function AppBar() {

return(
    <Box color="white" px={6} py={1} shadow="md" bg={{ base: "blue.600", _dark: "blue.200" }}>
            <Flex maxW="1200px" mx="auto" justify="space-between" align="center">
              <Text fontSize="3xl" fontWeight="bold" className="text-white" _dark={{ color: "black" }}>
                داشبورد 
              </Text>
              <Flex gap={5}>
                <Button fontSize="lg" variant="ghost" color="white" className="text-black" _dark={{ color: "black" }}>خانه</Button>
                <Button fontSize="lg" variant="ghost" color="white" className="text-black" _dark={{ color: "black" }}>درباره ما</Button>
                <Button fontSize="lg" variant="ghost" color="white" className="text-black" _dark={{ color: "black" }}>خروج</Button>
                <ColorModeButton fontSize="lg" className="text-black" _dark={{ color: "black" }}/>
              </Flex>
            </Flex>
          </Box>
)
}