import React from "react";
import {
  Box,
  Heading,
  Text,
  Image,
  Flex,
  useColorModeValue,
  useBreakpointValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);
const MotionImage = motion(Image);

const Company = () => {
  const bg = useColorModeValue("gray.50", "gray.800");
  const textColor = useColorModeValue("gray.700", "gray.200");

  // Определяем, нужно ли включать анимацию
  const isDesktop = useBreakpointValue({ base: false, md: true });

  // Настройки анимации (используем только если isDesktop === true)
  const boxAnimation = isDesktop
    ? { initial: { opacity: 0, x: -50 }, whileInView: { opacity: 1, x: 0 } }
    : {};
  const imageAnimation = isDesktop
    ? { initial: { opacity: 0, x: 50 }, whileInView: { opacity: 1, x: 0 } }
    : {};

  return (
    <Box
      id="company"
      py={{ base: 16, md: 12 }}
      bg={bg}
      position="relative"
      overflow="hidden"
    >
      <Flex
        maxW="1200px"
        mx="auto"
        align="center"
        justify="space-between"
        direction={{ base: "column-reverse", md: "row" }}
        px={{ base: 6, md: 12 }}
        gap={12}
      >
        {/* Текстовый блок */}
        <MotionBox
          flex="1"
          textAlign={{ base: "center", md: "left" }}
          {...boxAnimation}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Heading
            size="2xl"
            mb={6}
            color="teal.600"
            fontWeight="extrabold"
            letterSpacing="-0.5px"
          >
            О компании
          </Heading>
          <Text
            fontSize={{ base: "md", md: "lg" }}
            color={textColor}
            lineHeight="tall"
          >
            Мы — не просто барбершоп. Мы — семья с собственным стилем,
            ценностями и уважением к каждому клиенту.
            Здесь царит атмосфера уверенности, вкуса и комфорта.
          </Text>
        </MotionBox>

        {/* Изображение */}
        <MotionImage
          flex="1"
          src="/assets/company.png"
          alt="Барбер за работой"
          borderRadius="lg"
          w="100%"
          h={{ base: "280px", md: "500px" }}
          objectFit="cover"
          boxShadow="2xl"
          {...imageAnimation}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          _hover={
            isDesktop
              ? {
                  transform: "scale(1.03)",
                  transition: "0.5s ease",
                  boxShadow: "xl",
                }
              : {}
          }
          filter="grayscale(20%) brightness(95%)"
        />
      </Flex>
    </Box>
  );
};

export default Company;