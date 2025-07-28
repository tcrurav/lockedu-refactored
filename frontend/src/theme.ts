import { createTheme, MantineColorsTuple, rem } from '@mantine/core';

const myColor: MantineColorsTuple = [
  '#DBDCEC', // done
  '#BFC0DD', // done
  '#A9ABDA', // done
  '#7072C2', // done
  '#4F51B3', // done
  '#3C3D85', // done
  '#393A58', // done
  '#31324E', // done
  '#2A2B44', // done
  '#222337', // done
  '#EFB115', // YELLOW DARK MODE - myColor.10
  '#EE686C', // RED DARK MODE - myColor.11
  '#57E389', // GREEN DARK MODE - myColor.12
];

export const theme = createTheme({
  colors: {
    myColor: myColor,
  },
  shadows: {
    md: '1px 1px 3px rgba(0, 0, 0, .25)',
    xl: '5px 5px 3px rgba(0, 0, 0, .25)',
  },
  headings: {
    fontFamily: 'Quicksand, sans-serif',
    sizes: {
      h1: { fontSize: rem(36) },
    },
  },
});
