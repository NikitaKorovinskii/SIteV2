// src/components/Hero.jsx
import React from "react";
import { Box, Heading, Text, Button, VStack, HStack, Icon } from "@chakra-ui/react";
import { FaPhone, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Hero = () => {
    return (
        <Box 
            id="hero"
            minH="90vh" // блок на весь экран
            bgImage="url('/assets/barber_work.jpg')" // путь к твоему фоновому изображению
            bgSize="cover"
            bgPosition="center"
            bgRepeat="no-repeat"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            textAlign="center"
            color="white"
            px={4}
        >
            <Heading size="2xl" mb={4} textShadow="2px 2px 4px rgba(0,0,0,0.6)">
                Добро пожаловать в Барбершоп - YARD !
            </Heading>
            <Text fontSize="xl" mb={6} textShadow="1px 1px 3px rgba(0,0,0,0.6)">
                Лучшие стрижки и уход за бородой
            </Text>
            <Button
                as="a"
                href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
                colorScheme="teal"
                size="lg"
                mb={10}
                _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
            >
                Записаться
            </Button>

            {/* Контакты */}
            <VStack spacing={4} align="center" maxW="400px" mx="auto">
                <HStack spacing={3}>
                    <Icon as={FaMapMarkerAlt} color="teal.500" />
                    <Text fontWeight="bold">Московская улица, 8, Киров</Text>
                </HStack>
                <HStack spacing={3}>
                    <Icon as={FaClock} color="teal.500" />
                    <Text>10:00–15:00 / 16:00–21:00, без выходных</Text>
                </HStack>
                <HStack spacing={3}>
                    <Icon as={FaPhone} color="teal.500" />
                    <Text fontWeight="bold">+7 (912) 374-34-11</Text>
                </HStack>
            </VStack>
        </Box>
    );
};

export default Hero;