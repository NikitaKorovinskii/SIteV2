import React from "react";
import {
  Box,
  Heading,
  Text,
  VStack,
  Link,
  Icon,
  HStack,
  Divider,
} from "@chakra-ui/react";
import { FaVk, FaPhone, FaClock, FaMapMarkerAlt } from "react-icons/fa";

const Location = () => {
  return (
    <Box
      id="location"
      bg="white"
      py={{ base: 12, md: 20 }}
      px={4}
      textAlign="center"
    >
      <Heading
        size="2xl"
        mb={6}
        fontWeight="extrabold"
        color="teal.600"
        letterSpacing="wide"
      >
        Как нас найти
      </Heading>

      <VStack spacing={5} maxW="500px" mx="auto" align="center">
        {/* Адрес */}
        <HStack spacing={3}>
          <Icon as={FaMapMarkerAlt} color="gray.600" boxSize={5} />
          <Text color="gray.700">Московская улица, 8, Киров</Text>
        </HStack>

        {/* Телефон */}
        <HStack spacing={3}>
          <Icon as={FaPhone} color="gray.600" boxSize={5} />
          <Link href="tel:+79123743411" color="gray.700" _hover={{ color: "teal.500" }}>
            +7 (912) 374-34-11
          </Link>
        </HStack>

        {/* Время работы */}
        <HStack spacing={3}>
          <Icon as={FaClock} color="gray.600" boxSize={5} />
          <Text color="gray.700">10:00–15:00 / 16:00–21:00, без выходных</Text>
        </HStack>

        {/* VK */}
        <HStack spacing={3}>
          <Icon as={FaVk} color="gray.600" boxSize={5} />
          <Link
            href="https://vk.com/yard_barbershop?from=groups"
            isExternal
            color="gray.700"
            _hover={{ color: "teal.500" }}
          >
            Наш VK
          </Link>
        </HStack>
      </VStack>

      <Divider my={10} w="80%" mx="auto" borderColor="gray.200" />

      {/* Карта */}
      <Box
        w={{ base: "100%", md: "80%" }}
        h="380px"
        mx="auto"
        borderRadius="lg"
        overflow="hidden"
        boxShadow="sm"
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