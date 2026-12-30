import LogoImage from "../resources/images/don-pizzon-logo.webp";
import { Box, Image } from "@chakra-ui/react";

export default function Logo({ wSize, hSize, mtSize }) {
  return (
    <Box w={wSize} h={hSize} mt={mtSize} objectFit="cover" mx="auto">
      <Image alt="Don Pizzon logo" src={LogoImage} />
    </Box>
  );
}
