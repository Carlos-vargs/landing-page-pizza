import { Flex, Image } from "@chakra-ui/react";
import ImageBg from "../resources/images/facts-bg.webp";
import pizzaIngredients from "../resources/images/pizza-ingredients.webp";
import InfoContainer from "./InfoContainer";
import useNearViewport from "./useNearViewport";

export default function Section3() {
  const [bgRef, isNear] = useNearViewport();
  return (
    <Flex
      position="relative"
      ref={bgRef}
      bgImg={isNear ? `url(${ImageBg})` : undefined}
      color="white"
      w="full"
      h={["1460px", "1460px", "1460px", "800px", "800px"]}
      bgPosition={["right", "right", "right", "center", "center"]}
      bgSize={["auto", "auto", "auto", "cover", "cover"]}
      bgRepeat={["repeat-y", "repeat-y", "repeat-y", "no-repeat", "no-repeat"]}
      justifyContent={[
        "flex-end",
        "flex-end",
        "flex-end",
        "flex-end",
        "flex-end",
      ]}
      pr={["0px", "0px", "0px", "190px", "190px"]}
      py="108px"
      flexDirection={["column", "column", "column", "row", "row"]}
    >
      <Image alt="Pizza with its ingredients" loading="lazy"
        position="absolute"
        left={["50%", "50%", "50%", "200px", "200px"]}
        src={pizzaIngredients}
        top={["80px", "80px", "80px", "0px", "0px"]}
        w={["300px", "300px", "300px", "auto", "auto"]}
        transform={[
          "translateX(-50%)",
          "translateX(-50%)",
          "translateX(-50%)",
          "translateX(0%)",
          "translateX(0%)",
        ]}
      />
      <InfoContainer />
    </Flex>
  );
}
