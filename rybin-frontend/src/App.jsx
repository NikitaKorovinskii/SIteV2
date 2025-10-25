import React from "react";
import { ChakraProvider, Box } from "@chakra-ui/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Team from "./components/Team";
import Footer from "./components/Footer";
import Location from "./components/Location";
import Company from "./components/Company";

function App() {
  return (
    <ChakraProvider>
      <Box fontFamily="Roboto, sans-serif">
        <Header />
        <Hero />
        <Services />
        <Team />
        <Company />
        <Location />
        <Footer />
      </Box>
    </ChakraProvider>
  );
}

export default App;