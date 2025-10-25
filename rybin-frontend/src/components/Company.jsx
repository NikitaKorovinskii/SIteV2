// src/components/Company.jsx
import React from "react";
import { Box, Heading, Text, Image, Flex } from "@chakra-ui/react";

const Company = () => {
  return (
    <Box py={4} bg="gray.50"  id="company">
      <Flex
        maxW="1000px"
        mx="auto"
        align="center"
        direction={{ base: "column", md: "row" }}
        px={6}
        gap={10}
      >
        
        {/* Текст справа */}
        <Box flex="1" textAlign={{ base: "center", md: "left" }}>
          <Heading size="2xl" mb={4}>О компании</Heading>
          <Text fontSize="lg" color="gray.700" lineHeight="tall">
            Мы – дружная семья с высоким стандартом качества и ценностями. 
            За годы мы выработали свой особенный стиль и рады приобщать клиентов к прекрасному. 
            У нас не просто парикмахерская, это сообщество.
          </Text>
        </Box>
        {/* Картинка слева */}
        <Box flex="1">
          <Image
            src="/assets/barber_work.jpg" // замените на реальный путь к картинке
            alt="Барбер стрижет"
            borderRadius="md"
            w="100%"
            h={{ base: "auto", md: "600px" }}
            objectFit="cover"
            boxShadow="md"
          />
        </Box>
      </Flex>
    </Box>
  );
};

export default Company;