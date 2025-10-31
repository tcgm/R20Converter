import React from 'react';
import { Box, Flex, Heading, Text, Link, Image } from '@chakra-ui/react';
import { useApp } from '../context/AppContext';

const Header: React.FC = () => {
    const { version } = useApp();

    return (
        <Box bg="dark.bg.secondary" shadow="sm" borderRadius="lg" p={6} mb={6} borderWidth="1px" borderColor="dark.border">
            <Flex align="center" justify="space-between" wrap="wrap">
                <Flex align="center" gap={4}>
                    <Image src="logo.png" alt="R20Converter Logo" boxSize="64px" />
                    <Box>
                        <Heading size="lg" color="brand.400">
                            R20Converter
                        </Heading>
                        {version && (
                            <Text fontSize="sm" color="dark.text.muted">
                                Version {version}
                            </Text>
                        )}
                    </Box>
                </Flex>
                <Link
                    href="https://github.com/kakaroto/R20Converter"
                    isExternal
                    color="brand.400"
                    fontSize="sm"
                    _hover={{ color: 'brand.300' }}
                >
                    Help & Documentation
                </Link>
            </Flex>
        </Box>
    );
};

export default Header;
