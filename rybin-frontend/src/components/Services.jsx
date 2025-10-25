import React from "react";
import {
    Box,
    Heading,
    Text,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    VStack,
    Button,
    useBreakpointValue,
} from "@chakra-ui/react";

const servicesData = [
    {
        name: "Мужская стрижка",
        time: "1 ч",
        description:
            "Включает консультацию с мастером, мытьё головы до и по желанию после стрижки, укладка с использованием проф. средств, обработка лосьоном или бальзамом на выбор",
        price: "1 500 ₽",
    },
    {
        name: "Оформление бороды",
        time: "1 ч",
        description:
            "Включает консультацию с мастером, создание формы с учётом пожеланий и особенностей лица, укладка с использованием проф. средств, обработка лосьоном или бальзамом на выбор",
        price: "1 300 ₽",
    },
    {
        name: "Мужская стрижка + оформление бороды",
        time: "1 ч 30 мин",
        description:
            "Включает в себя две основные услуги - стрижка и борода. Включает консультацию с мастером.",
        price: "2 400 ₽",
    },
    {
        name: "Тонировка (бороды/головы)",
        time: "30 мин",
        description:
            "Включает консультацию с мастером, подбор натурального тона для головы/бороды",
        price: "500 – 700 ₽",
    },
    {
        name: "Воск",
        time: "-",
        description:
            "Включает удаление одной или трёх зон на выбор - нос, уши, брови. В конце обработка лосьоном или бальзамом на выбор",
        price: "100 – 300 ₽",
    },
];

const Services = () => {
    const isMobile = useBreakpointValue({ base: true, md: false });

    return (
        <Box py={20} bg="gray.50" textAlign="center" id = 'services'>
            <Heading size="2xl" mb={4}>
                Наши услуги
            </Heading>

            <Text fontSize="lg" mb={10} maxW="800px" mx="auto" color="gray.700" lineHeight="tall">
                Мы создаем простые и стильные мужские прически, делаем нашу работу хорошо и быстро.
                Познакомьтесь с нашими услугами подробнее.
            </Text>

            {isMobile ? (
                // Мобильная версия - карточки
               <VStack spacing={6} maxW="90%" mx="auto">
        {servicesData.map((service, idx) => (
            <Box
                key={idx}
                p={5}
                bg="white"
                borderRadius="md"
                boxShadow="md"
                textAlign="left"
                wordBreak="break-word"
                _hover={{ boxShadow: "xl", transform: "translateY(-3px)", transition: "0.3s" }}
            >
                <Heading size="md" mb={2} textAlign="center">{service.name}</Heading>
                <Text fontWeight="bold" mb={2} textAlign="center">{service.time}</Text>
                <Text fontSize="sm" color="gray.600" mb={2} lineHeight="tall">{service.description}</Text>
                <Text fontWeight="bold" textAlign="center">{service.price}</Text>
            </Box>
        ))}
    </VStack>
            ) : (
                // Десктопная версия - таблица
                <Table
                    variant="simple"
                    size="md"
                    maxW="1000px"
                    mx="auto"
                    bg="white"
                    boxShadow="md"
                    borderRadius="md"
                >
                    <Thead bg="gray.100">
                        <Tr>
                            <Th fontWeight="bold" fontSize="lg">Услуга</Th>
                            <Th fontWeight="bold" fontSize="lg">Время</Th>
                            <Th fontWeight="bold" fontSize="lg">Описание</Th>
                            <Th fontWeight="bold" fontSize="lg">Цена</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {servicesData.map((service, idx) => (
                            <Tr key={idx}>
                                <Td>{service.name}</Td>
                                <Td>{service.time}</Td>
                                <Td>{service.description}</Td>
                                <Td>{service.price}</Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            )}

            {/* Кнопка Записаться */}
            <Box mt={10}>
                <Button
                    as="a"
                    href="https://n1683546.yclients.com/company/1507116/personal/menu?o="
                    colorScheme="teal"
                    size="lg"
                    _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
                >
                    Записаться
                </Button>
            </Box>
        </Box>
    );
};

export default Services;