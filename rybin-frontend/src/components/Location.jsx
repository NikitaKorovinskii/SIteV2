import React from "react";
import { Box, Heading, Text, VStack, Link, Icon, HStack } from "@chakra-ui/react";
import { FaVk, FaPhone, FaClock, FaMapMarkerAlt } from "react-icons/fa";

const Location = () => {
  return (
    <Box py={8} bg="gray.50" textAlign="center" id="location">
      <Heading size="xl" mb={8}>Как нас найти</Heading>
      
      <VStack spacing={4} align="center" maxW="600px" mx="auto">
        {/* Адрес */}
        <HStack spacing={3} justify="center">
          <Icon as={FaMapMarkerAlt} color="teal.500" />
          <Text textAlign="center">Московская улица, 8, Киров</Text>
        </HStack>

        {/* Телефон */}
        <HStack spacing={3} justify="center">
          <Icon as={FaPhone} color="teal.500" />
          <Link href="tel:+79123743411" textAlign="center">+7 (912) 374-34-11</Link>
        </HStack>

        {/* Время работы */}
        <HStack spacing={3} justify="center">
          <Icon as={FaClock} color="teal.500" />
          <Text textAlign="center">Мы открыты: 10:00–15:00, 16:00–21:00, без выходных</Text>
        </HStack>

        {/* Ссылка на ВКонтакте */}
        <HStack spacing={3} justify="center">
          <Icon as={FaVk} color="teal.500" />
          <Link href="https://vk.com/yard_barbershop?from=groups" isExternal textAlign="center">
            Наш VK
          </Link>
        </HStack>
      </VStack>

      {/* Встроенная Яндекс.Карта */}
      <Box
        w={{ base: "100%", md: "80%" }}
        h="400px"
        mt={6}
        borderRadius="md"
        overflow="hidden"
        boxShadow="md"
        mx="auto"
      >
        <iframe
          title="Barbershop Map"
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A0620e384efe5444a40093ad4db5358739b6d2ed971265edf9318320f1d2c4356&source=constructorLink"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </Box>
    </Box>
  );
};

export default Location;