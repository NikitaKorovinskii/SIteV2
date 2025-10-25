// src/components/Team.jsx
import React from "react";
import { Box, Heading, SimpleGrid, VStack, Image, Text, Link } from "@chakra-ui/react";
const Team = () => {
  return (
    <Box py={20} bg="gray.100" textAlign="center" id = 'team'>
      {/* Заголовок */}
      <Heading size="2xl" mb={4}>Познакомьтесь с мастерами</Heading>

      {/* Описание */}
      <Text fontSize="xl" lineHeight="tall" mb={10} maxW="700px" mx="auto">
        Наши мастера обладают прекрасным стилем и высокими профессиональными качествами.
      </Text>

      {/* Команда */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        <VStack>
          <Link href='https://n1683546.yclients.com/company/1507116/personal/select-master?o=m4393890' isExternal>
            <Image
              borderRadius="md"
              boxSize="350px"
              src="/assets/barber.jpg"
              alt="Барбер 1"
              _hover={{ transform: "scale(1.04)", transition: "0.3s" }}
            />
          </Link>
          <Text fontSize="xl">Сивков Никита</Text>
        </VStack>
        <VStack>
          <Link href='https://n1683546.yclients.com/company/1507116/personal/select-master?o=m4393998' isExternal>
            <Image
              borderRadius="md"
              boxSize="350px"
              src="/assets/barber.jpg"
              alt="Барбер 2"
              _hover={{ transform: "scale(1.04)", transition: "0.3s" }}
            />
          </Link>
          <Text fontSize="xl">Бушманов Александр</Text>
        </VStack>
        <VStack>
          <Link href='https://n1683546.yclients.com/company/1507116/personal/select-master?o=m4393983' isExternal>
            <Image
              borderRadius="md"
              boxSize="350px"
              src="/assets/barber.jpg"
              alt="Барбер 3"
              _hover={{ transform: "scale(1.04)", transition: "0.3s" }}
            />
          </Link>
          <Text fontSize="xl">Рыбин Максим</Text>
        </VStack>
      </SimpleGrid>
    </Box>
  );
};
export default Team;