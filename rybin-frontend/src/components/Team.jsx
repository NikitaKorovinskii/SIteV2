import React from "react";
import {
  Box,
  Heading,
  Text,
  VStack,
  Image,
  Link,
  SimpleGrid,
  useBreakpointValue,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const Team = () => {
  const isDesktop = useBreakpointValue({ base: false, md: true });
  const bg = useColorModeValue("gray.50", "gray.900");
  const textColor = useColorModeValue("gray.700", "gray.300");

  const masters = [
    {
      name: "Сивков Никита",
      img: "/assets/sivkov.png",
      link: "https://n1683546.yclients.com/company/1507116/personal/select-master?o=m4393890",
    },
    {
      name: "Бушманов Александр",
      img: "/assets/bysh.png",
      link: "https://n1683546.yclients.com/company/1507116/personal/select-master?o=m4393998",
    },
    {
      name: "Рыбин Максим",
      img: "/assets/barber.jpg",
      link: "https://n1683546.yclients.com/company/1507116/personal/select-master?o=m4393983",
    },
  ];

  return (
    <Box id="team" pt={10} pb={20} py={{ base: 16, md: 2 }} bg={bg} textAlign="center">
      <Heading size="2xl" mb={4} color="teal.600" fontWeight="extrabold">
        Познакомьтесь с мастерами
      </Heading>

      <Text fontSize={{ base: "md", md: "lg" }} color={textColor} mb={12} maxW="700px" mx="auto">
        Каждый из наших мастеров — профессионал, который вкладывает душу в каждую стрижку.
      </Text>

      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={10} maxW="1200px" mx="auto" px={{ base: 6, md: 12 }}>
        {masters.map((master, idx) => (
          <MotionBox
            key={idx}
            initial={isDesktop ? { opacity: 0, y: 40 } : {}}
            whileInView={isDesktop ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            viewport={{ once: true }}
          >
            <VStack spacing={4}>
              <Link href={master.link} isExternal w="100%" _hover={{ textDecoration: "none" }}>
                <Image
                  src={master.img}
                  alt={master.name}
                  borderRadius="lg"
                  w="100%"
                  h={{ base: "280px", md: "350px" }}
                  objectFit="cover"
                  boxShadow="md"
                  _hover={
                    isDesktop
                      ? {
                          transform: "scale(1.03)",
                          transition: "0.4s ease",
                          boxShadow: "xl",
                        }
                      : {}
                  }
                />
              </Link>
              <Text fontSize="xl" fontWeight="medium" color={textColor}>
                {master.name}
              </Text>
            </VStack>
          </MotionBox>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default Team;