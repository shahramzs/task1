import {  
  Box,
  Flex,
  Text,
  Button,
  Container,
  VStack} from "@chakra-ui/react";
import Footer from "../components/footer";
import AppBar from "../components/appBar";
import SideBar from "../components/sidebar";
import Dashboard from "./components/dashboard";

export default function Home() {
    return(
    <Flex direction="column" minH="100vh" bg={{ base: "white", _dark: "black" }}>
      {/* Navbar */}
      <AppBar/>

       {/* 🟡 Main Area */}
      <Flex flex="1">

        {/* 🟣 Sidebar */}
        <SideBar/>

        {/* 🟢 Content */}
        <Container maxW="100%" p={6}>
          <Text fontSize="2xl" fontWeight="bold"  className="text-black" _dark={{ color: "white" }}>
           داشبورد اصلی
          </Text>
          <Text mt={4}>
           <Dashboard/>
          </Text>
        </Container>

      </Flex>
      {/* Footer */}
     <Footer/>
    </Flex>
  );
}
    
