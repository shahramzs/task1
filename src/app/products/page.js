'use client'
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
import { useEffect, useState } from "react";
import ProductList from "./componets/productList";

export default function Home() {
const [product, setProduct] = useState([]);

useEffect(() => {
  fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => {
      console.log(data); // دیتا واقعی
      setProduct(data.products); // مهم ✅
    });
}, []);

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
          <Text fontSize="2xl" fontWeight="bold" className="text-black" _dark={{ color: "white" }}>
           محصولات
          </Text>
          <Text mt={4} className="text-black" _dark={{ color: "white" }}>
           <ProductList products={product}/>
          </Text>
        </Container>

      </Flex>
      {/* Footer */}
     <Footer/>
    </Flex>
  );
}
    
