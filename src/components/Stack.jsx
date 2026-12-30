import { Flex, forwardRef } from "@chakra-ui/react";

// Vertical stack that spaces children with margins, as Chakra 1 did: the margin adds to
// `gridGap` and replaces each child's own top margin. The page layouts rely on that.
const Stack = forwardRef(function Stack({ sx, ...props }, ref) {
  return (
    <Flex
      ref={ref}
      flexDirection="column"
      sx={{ "& > :not(style) ~ :not(style)": { marginTop: "0.5rem" }, ...sx }}
      {...props}
    />
  );
});

export default Stack;
