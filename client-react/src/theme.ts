import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

// Theme configuration
const config: ThemeConfig = {
    initialColorMode: 'dark',
    useSystemColorMode: false,
};

// Color palette
const colors = {
    brand: {
        50: '#e3f2fd',
        100: '#bbdefb',
        200: '#90caf9',
        300: '#64b5f6',
        400: '#42a5f5',
        500: '#2196f3',
        600: '#1e88e5',
        700: '#1976d2',
        800: '#1565c0',
        900: '#0d47a1',
    },
    dark: {
        bg: {
            primary: '#1a202c',
            secondary: '#2d3748',
            tertiary: '#4a5568',
        },
        text: {
            primary: '#f7fafc',
            secondary: '#e2e8f0',
            muted: '#a0aec0',
        },
        border: '#4a5568',
    },
};

// Component style overrides
const components = {
    Button: {
        defaultProps: {
            colorScheme: 'brand',
        },
    },
    Card: {
        baseStyle: {
            container: {
                bg: 'dark.bg.secondary',
                borderColor: 'dark.border',
            },
        },
    },
    Input: {
        variants: {
            outline: {
                field: {
                    bg: 'dark.bg.primary',
                    borderColor: 'dark.border',
                    _hover: {
                        borderColor: 'brand.500',
                    },
                    _focus: {
                        borderColor: 'brand.500',
                        boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    },
                },
            },
        },
        defaultProps: {
            variant: 'outline',
        },
    },
    Textarea: {
        variants: {
            outline: {
                bg: 'dark.bg.primary',
                borderColor: 'dark.border',
                _hover: {
                    borderColor: 'brand.500',
                },
                _focus: {
                    borderColor: 'brand.500',
                    boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                },
            },
        },
        defaultProps: {
            variant: 'outline',
        },
    },
    NumberInput: {
        variants: {
            outline: {
                field: {
                    bg: 'dark.bg.primary',
                    borderColor: 'dark.border',
                    _hover: {
                        borderColor: 'brand.500',
                    },
                    _focus: {
                        borderColor: 'brand.500',
                        boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    },
                },
            },
        },
        defaultProps: {
            variant: 'outline',
        },
    },
    Accordion: {
        baseStyle: {
            container: {
                borderColor: 'dark.border',
            },
            button: {
                _hover: {
                    bg: 'dark.bg.tertiary',
                },
            },
        },
    },
    Alert: {
        variants: {
            subtle: {
                container: {
                    bg: 'dark.bg.secondary',
                },
            },
        },
    },
    Progress: {
        baseStyle: {
            track: {
                bg: 'dark.bg.tertiary',
            },
        },
    },
};

// Global styles
const styles = {
    global: {
        body: {
            bg: 'dark.bg.primary',
            color: 'dark.text.primary',
        },
        '*::placeholder': {
            color: 'dark.text.muted',
        },
    },
};

// Create and export theme
const theme = extendTheme({
    config,
    colors,
    components,
    styles,
    fonts: {
        heading: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
        body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
        mono: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier, monospace',
    },
    shadows: {
        outline: '0 0 0 3px rgba(33, 150, 243, 0.6)',
    },
});

export default theme;
