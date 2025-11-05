// src/components/Header.jsx
import React from "react";
import {
  Box,
  Flex,
  Spacer,
  Link,
  HStack,
  IconButton,
  useDisclosure,
  VStack,
  Collapse,
  Button,
  Image,
} from "@chakra-ui/react";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const { isOpen, onToggle, onClose } = useDisclosure();

  const links = [
    { name: "Главная", href: "#" },
    { name: "Услуги", href: "#services" },
    { name: "Мастера", href: "#team" },
    { name: "Компания", href: "#company" },
    { name: "Контакты", href: "#location" },
  ];

  return (
    <Box
      position="sticky"
      top={0}
      zIndex={1000}
      backdropFilter="blur(10px)"
      bg="rgba(10, 25, 47, 0.85)"
      color="white"
      boxShadow="0 4px 20px rgba(0, 0, 0, 0.2)"
      px={6}
      py={4}
    >
      <Flex align="center" maxW="1200px" mx="auto">
        {/* Логотип */}
        <Link href="#">
          <Image
            src="/assets/logo.jpg"
            alt="Barbershop Logo"
            boxSize="50px"
            borderRadius="full"
            objectFit="cover"
            border="2px solid rgba(255,255,255,0.1)"
          />
        </Link>
        <Spacer />

        {/* Десктопное меню */}
        <HStack spacing={8} display={{ base: "none", md: "flex" }}>
          {links.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              fontWeight="medium"
              fontSize="lg"
              _hover={{
                color: "teal.300",
                textDecoration: "none",
                transition: "0.2s",
              }}
            >
              {link.name}
            </Link>
          ))}
          <Button
            as="a"
            href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
            colorScheme="teal"
            size="sm"
            ml={4}
            px={6}
            borderRadius="full"
            _hover={{ transform: "scale(1.05)", transition: "0.2s" }}
          >
            Записаться
          </Button>
        </HStack>

        {/* Кнопка мобильного меню */}
        <IconButton
          aria-label="Toggle Menu"
          icon={isOpen ? <FaTimes /> : <FaBars />}
          display={{ md: "none" }}
          onClick={onToggle}
          ml={2}
          variant="ghost"
          _hover={{ bg: "rgba(255,255,255,0.1)" }}
        />
      </Flex>

      {/* Мобильное меню */}
      <Collapse in={isOpen} animateOpacity>
        <VStack
          mt={4}
          display={{ md: "none" }}
          bg="rgba(15, 30, 55, 0.95)"
          borderRadius="md"
          shadow="md"
          align="center"
          spacing={0}
          pb={4}
        >
          {links.map((link, idx) => (
            <Box
              key={idx}
              w="full"
              borderBottom={
                idx !== links.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none"
              }
            >
              <Link
                href={link.href}
                display="block"
                py={4}
                textAlign="center"
                w="full"
                fontSize="lg"
                onClick={onClose} // 🔹 закрываем меню при клике
                _hover={{
                  bg: "rgba(255,255,255,0.1)",
                  textDecoration: "none",
                }}
              >
                {link.name}
              </Link>
            </Box>
          ))}

        </VStack>
      </Collapse>
    </Box>
  );
};

export default Header;