'use client'
import {
  Box,
  Flex,
  Text,
  SimpleGrid,
  Spinner,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [p, u, c] = await Promise.all([
          fetch("https://dummyjson.com/products").then((r) => r.json()),
          fetch("https://dummyjson.com/users").then((r) => r.json()),
          fetch("https://dummyjson.com/carts").then((r) => r.json()),
        ]);

        setProducts(p.products);
        setUsers(u.users);
        setCarts(c.carts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  if (loading) {
    return (
      <Flex justify="center" align="center" h="100vh">
        <Spinner size="xl" />
      </Flex>
    );
  }

  // 📊 Chart Data
  const chartData = [
    { name: "Products", value: products.length },
    { name: "Users", value: users.length },
    { name: "Orders", value: carts.length },
  ];
  
    const avgRating = products.reduce((sum, p) => sum + p.rating, 0) / products.length;
    const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / products.length;
    const totalPrice =products.reduce((sum, p) => sum + p.price, 0);
  const chartData2 = [
  { name: "Avg Rating", value: avgRating },
  { name: "Avg Price", value: avgPrice },
  { name: "Max Price", value: Math.max(...products.map(p => p.price)) },
  { name: "Min Price", value: Math.min(...products.map(p => p.price)) },
];

  return (
    <Box p={6}>

      {/* 🟢 Stats Cards */}
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={6} mb={10}>
        <StatCard title="📦 Products" value={products.length} />
        <StatCard title="👥 Users" value={users.length} />
        <StatCard title="🛒 Orders" value={carts.length} />
      </SimpleGrid>

      {/* 📊 Chart */}
      <Box h="300px" mb={10} p={5} shadow="md" borderRadius="xl">
        <Text mb={4} fontWeight="bold" className="text-black" _dark={{ color: "white" }} >Overview</Text>

        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData2}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      {/* 🟡 Latest Products */}
      <Text fontSize="xl" mb={4} fontWeight="bold" className="text-black" _dark={{ color: "white" }}>
        Latest Products
      </Text>
      <SimpleGrid columns={{ base: 1, md: 4 }} gap={6} mb={10}>
        {products.slice(0, 4).map((p) => (
          <MiniCard key={p.id} title={p.title} image={p.thumbnail} />
        ))}
      </SimpleGrid>

      {/* 🔵 Latest Users */}
      <Text fontSize="xl" mb={4} fontWeight="bold" className="text-black" _dark={{ color: "white" }}>
        Latest Users
      </Text>
      <SimpleGrid columns={{ base: 1, md: 4 }} gap={6}>
        {users.slice(0, 4).map((u) => (
          <MiniCard
            key={u.id}
            title={`${u.firstName} ${u.lastName}`}
            image={u.image}
          />
        ))}
      </SimpleGrid>

    </Box>
  );
}

// 📊 Stat Card
function StatCard({ title, value }) {
  return (
    <Box p={5} shadow="md" borderRadius="xl">
      <Text className="text-black" _dark={{ color: "white" }}>{title}</Text>
      <Text fontSize="2xl" fontWeight="bold" className="text-black" _dark={{ color: "white" }}>
        {value}
      </Text>
    </Box>
  );
}

// 🧩 Mini Card
function MiniCard({ title, image }) {
  return (
    <Box p={3} shadow="md" borderRadius="xl">
      <img
        src={image}
        alt={title}
        style={{ borderRadius: "10px", marginBottom: "10px" }}
      />
      <Text fontSize="sm" fontWeight="bold" className="text-black" _dark={{ color: "white" }}>
        {title}
      </Text>
    </Box>
  );
}