import React from 'react';
import { Box, Flex, Button, Spinner } from '@chakra-ui/react';

interface FooterProps {
    step: number;
    onPrevious: () => void;
    onNext: () => void;
    canProceed: boolean;
    conversionDone: boolean;
    conversionError: boolean;
}

const Footer: React.FC<FooterProps> = ({
    step,
    onPrevious,
    onNext,
    canProceed,
    conversionDone,
    conversionError,
}) => {
    const handleClose = () => {
        window.close();
    };

    return (
        <Box
            position="sticky"
            bottom={0}
            bg="dark.bg.secondary"
            borderTop="1px"
            borderColor="dark.border"
            p={4}
            mt="auto"
        >
            <Flex justify="center" gap={4}>
                {step < 3 && step > 0 && (
                    <Button
                        colorScheme="gray"
                        onClick={onPrevious}
                    >
                        Back
                    </Button>
                )}

                {step < 3 ? (
                    <Button
                        colorScheme={step === 2 ? 'green' : 'blue'}
                        onClick={onNext}
                        isDisabled={!canProceed}
                        px={8}
                    >
                        {step < 2 ? 'Next Step' : 'Start Conversion'}
                    </Button>
                ) : (
                    <Button
                        colorScheme={conversionDone ? (conversionError ? 'red' : 'green') : 'blue'}
                        onClick={handleClose}
                        isDisabled={!conversionDone}
                        px={8}
                    >
                        {!conversionDone ? (
                            <>
                                <Spinner size="sm" mr={2} />
                                Conversion in progress...
                            </>
                        ) : (
                            'Exit'
                        )}
                    </Button>
                )}
            </Flex>
        </Box>
    );
};

export default Footer;
