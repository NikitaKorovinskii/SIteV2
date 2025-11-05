import React from "react";
import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  VStack,
  Button,
  Divider,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

// Основные услуги
const mainServices = [
  {
    id: 1,
    name: "Мужская стрижка",
    duration: "1 ч",
    description:
      "Консультация с мастером, мытьё головы до и по желанию после стрижки, укладка с проф. средствами, обработка лосьоном или бальзамом на выбор.",
    price: "1 500 ₽",
  },
  {
    id: 2,
    name: "Оформление бороды",
    duration: "1 ч",
    description:
      "Консультация с мастером, создание формы с учётом пожеланий и особенностей лица, укладка с проф. средствами, обработка лосьоном или бальзамом на выбор.",
    price: "1 300 ₽",
  },
  {
    id: 3,
    name: "Мужская стрижка + оформление бороды",
    duration: "1 ч 30 мин",
    description: "Включает в себя две основные услуги — стрижка и борода.",
    price: "2 400 ₽",
  },
  {
    id: 4,
    name: "Мужская стрижка (премиум)",
    duration: "1 ч",
    description:
      "Консультация с мастером, мытьё головы до и после, укладка с использованием профессиональных средств, уход с бальзамом или лосьоном.",
    price: "1 700 ₽",
  },
  {
    id: 5,
    name: "Оформление бороды (премиум)",
    duration: "1 ч",
    description:
      "Создание формы бороды с учётом особенностей лица, укладка и уход профессиональными средствами.",
    price: "1 300 ₽",
  },
  {
    id: 6,
    name: "Стрижка + борода (премиум)",
    duration: "1 ч 30 мин",
    description: "Две основные услуги — стрижка и борода.",
    price: "2 500 ₽",
  },
];

// Дополнительные услуги
export const extraServices = [
  {
    category: "Тонировка",
    items: [
      {
        name: "Тонировка (бороды / головы)",
        description:
          "30 мин · Консультация с мастером, подбор натурального тона для головы или бороды.",
        price: "500 – 700 ₽",
      },
      {
        name: "Тонировка (бороды / головы, премиум)",
        description:
          "30 мин · Подбор идеального тона, использование профессиональных щадящих средств.",
        price: "1 000 – 1 500 ₽",
      },
    ],
  },
  {
    category: "Воск",
    items: [
      {
        name: "Воск (стандарт)",
        description:
          "30 мин · Удаление одной или трёх зон на выбор — нос, уши, брови. Обработка лосьоном или бальзамом.",
        price: "100 – 300 ₽",
      },
      {
        name: "Воск (премиум)",
        description:
          "30 мин · Удаление волос в выбранных зонах — нос, уши, брови. Завершение профессиональным уходом.",
        price: "100 – 300 ₽",
      },
    ],
  },
];

const Services = () => {
  const bg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");
  const textColor = useColorModeValue("gray.700", "gray.300");

  return (
    <Box py={{ base: 16, md: 10 }} bg={bg} id="services" textAlign="center">
      <Heading size="2xl" mb={4}>
        Услуги
      </Heading>

      <Text fontSize="lg" mb={10} maxW="700px" mx="auto" color={textColor}>
        Мужские стрижки, оформление бороды и качественный уход — просто, стильно и
        с вниманием к деталям.
      </Text>

      {/* Основные услуги */}
      <Heading size="lg" mb={6}>
        Основные
      </Heading>
      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: 3 }}
        spacing={8}
        maxW="1200px"
        mx="auto"
        px={4}
      >
        {mainServices.map((service, idx) => (
          <MotionBox
            key={idx}
            p={6}
            bg={cardBg}
            borderRadius="lg"
            boxShadow="md"
            whileHover={{ scale: 1.03 }}
            transition="0.3s ease"
            textAlign="left"
          >
            <VStack align="start" spacing={3}>
              <Heading size="md" color="teal.600">
                {service.name}
              </Heading>
              <Text fontSize="sm" color="gray.500">
                {service.time}
              </Text>
              <Text color={textColor} lineHeight="tall">
                {service.description}
              </Text>
              <Text fontWeight="bold" fontSize="lg">
                {service.price}
              </Text>
            </VStack>
          </MotionBox>
        ))}
      </SimpleGrid>
      <Box mt={12}>
        <Button
          as="a"
          href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
          colorScheme="teal"
          size="lg"
          borderRadius="full"
          _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
        >
          Записаться
        </Button>
      </Box>
      

      {/* Разделитель */}
      <Divider my={4} maxW="700px" mx="auto" />

      {/* Дополнительные услуги с фоном */}
      <Box
        id="extra-services"
        position="relative"
        py={{ base: 16, md: 24 }}
        bgImage="url('/assets/photobarbersop.png')" // ← путь к твоему фото
        bgSize="cover"
        bgPosition="center"
        bgRepeat="no-repeat"
        color="white"
      >
        {/* Затемнение */}
        <Box
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
          bg="rgba(0, 0, 0, 0.6)"
          filter="grayscale(80%)"
          zIndex={0}
        />

        {/* Контент поверх фона */}
        <Box position="relative" zIndex={1} maxW="700px" mx="auto" px={4}>
          <Heading size="lg" mb={6} color="white">
            Дополнительно
          </Heading>

          <Accordion allowMultiple>
            {extraServices.map((category, idx) => (
              <AccordionItem
                key={idx}
                border="none"
                mb={3}
                bg="rgba(255, 255, 255, 0.1)"
                borderRadius="md"
                backdropFilter="blur(4px)"
              >
                <h2>
                  <AccordionButton
                    _expanded={{ bg: "rgba(255, 255, 255, 0.15)" }}
                    borderRadius="md"
                    p={4}
                  >
                    <Box flex="1" textAlign="left" fontWeight="semibold">
                      {category.category}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                </h2>
                <AccordionPanel pb={4}>
                  <VStack align="start" spacing={2}>
                    {category.items.map((item, subIdx) => (
                      <Text key={subIdx}>
                        {item.name} — <b>{item.price}</b>
                      </Text>
                    ))}
                  </VStack>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Box>
      </Box>

      {/* Кнопка записи */}
      <Box mt={12}>
        <Button
          as="a"
          href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
          colorScheme="teal"
          size="lg"
          borderRadius="full"
          _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
        >
          Записаться
        </Button>
      </Box>
    </Box>
  );
};

export default Services;