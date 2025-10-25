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
  const { isOpen, onToggle } = useDisclosure();

  const links = [
  { name: "Главная", href: "#" },
  { name: "Услуги", href: "#services" },
  { name: "Мастера", href: "#team" },
   { name: "Компания", href: "#company" },
  { name: "Контакты", href: "#location" },
];

  return (
    <Box bg="blue.900" color="white" px={6} py={4} position="sticky" top={0} zIndex={1000}>
      <Flex align="center" maxW="1200px" mx="auto">
        {/* Логотип */}
        <Link href="#">
          <Image
            src="/assets/logo.jpg"
            alt="Barbershop Logo"
            boxSize="50px"
            objectFit="contain"
          />
        </Link>
        <Spacer />

        {/* Десктопное меню */}
        <HStack spacing={6} display={{ base: "none", md: "flex" }}>
          {links.map((link, idx) => (
            <Link key={idx} href={link.href} _hover={{ textDecoration: "underline" }}>
              {link.name}
            </Link>
          ))}
          <Button
            as="a"
            href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
            colorScheme="teal"
            size="sm"
            ml={4}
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
          _hover={{ bg: "gray.700" }}
        />
      </Flex>

      {/* Мобильное меню */}
<Collapse in={isOpen} animateOpacity>
  <VStack
    spacing={0} // убираем лишний спейс
    mt={4}
    display={{ md: "none" }}
    bg="gray.900"
    borderRadius="md"
    shadow="md"
    overflow="hidden"
  >
    {links.map((link, idx) => (
      <Box key={idx} w="full" borderBottom={idx !== links.length - 1 ? "1px solid #2D3748" : "none"}>
        <Link
          href={link.href}
          display="block"
          py={4}
          textAlign="center"
          w="full"
          _hover={{ bg: "gray.700", textDecoration: "none" }}
        >
          {link.name}
        </Link>
      </Box>
    ))}
    <Box w="full" pt={2} pb={4}>
      <Button
        as="a"
        href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
        colorScheme="teal"
        size="md"
        w="90%"
        mx="auto"
        _hover={{ transform: "scale(1.05)", transition: "0.2s" }}
      >
        Записаться
      </Button>
    </Box>
  </VStack>
</Collapse>
    </Box>
  );
};

export default Header;