// src/components/Footer.jsx
import React from "react";
import {
  Box,
  Text,
  Flex,
  Link,
  HStack,
  Icon,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import { FaInstagram, FaTelegramPlane, FaPhoneAlt,FaVk } from "react-icons/fa";

const Footer = () => {
  const bg = useColorModeValue("gray.900", "gray.800");
  const textColor = useColorModeValue("gray.200", "gray.300");

  return (
    <Box bg={bg} color={textColor} py={10} mt={10}>
      <VStack spacing={6} maxW="1200px" mx="auto" px={{ base: 6, md: 12 }}>
        {/* Первая строка: копирайт и иконки */}
        <Flex
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          w="full"
          gap={4}
        >
          <Text fontWeight="semibold" fontSize="lg" textAlign="center">
            © 2025 Barbershop YARD. Все права защищены.
          </Text>

          <HStack spacing={6}>
            <Link
              href="https://t.me/"
              isExternal
              _hover={{
                color: "teal.400",
                transform: "scale(1.1)",
                transition: "0.3s",
              }}
            >
              <Icon as={FaTelegramPlane} boxSize={5} />
            </Link>
            <Link
              href="https://vk.com/yard_barbershop?from=groups"
              isExternal
              _hover={{
                color: "teal.400",
                transform: "scale(1.1)",
                transition: "0.3s",
              }}
            >
              <Icon as={FaVk} boxSize={5} />
            </Link>

            <Link
              href="https://instagram.com/"
              isExternal
              _hover={{
                color: "teal.400",
                transform: "scale(1.1)",
                transition: "0.3s",
              }}
            >
              <Icon as={FaInstagram} boxSize={5} />
            </Link>

            <Link
              href="tel:+79123743411"
              _hover={{
                color: "teal.400",
                transform: "scale(1.1)",
                transition: "0.3s",
              }}
            >
              <Icon as={FaPhoneAlt} boxSize={5} />
            </Link>
          </HStack>
        </Flex>

        {/* Вторая строка: навигация */}
        <HStack
          spacing={{ base: 4, md: 8 }}
          justify="center"
          flexWrap="wrap"
          fontSize="sm"
          color="gray.400"
        >
          <Link href="#hero" _hover={{ color: "teal.300" }}>
            Главная
          </Link>
          <Link href="#services" _hover={{ color: "teal.300" }}>
            Услуги
          </Link>
          <Link href="#team" _hover={{ color: "teal.300" }}>
            Мастера
          </Link>
          <Link href="#location" _hover={{ color: "teal.300" }}>
            Контакты
          </Link>
          <Link href="#company" _hover={{ color: "teal.300" }}>
            О компании
          </Link>
        </HStack>
      </VStack>
    </Box>
  );
};

export default Footer;