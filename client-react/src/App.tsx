import React, { useState } from 'react';
import { Box, Container, VStack } from '@chakra-ui/react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FileSelect from './components/FileSelect';
import MainOptions from './components/MainOptions';
import AdvancedOptions from './components/AdvancedOptions';
import OutputWindow from './components/OutputWindow';

const AppContent: React.FC = () => {
    const [step, setStep] = useState<number>(0);
    const { fileType, folder, error, conversionDone, conversionError } = useApp();

    // Validation logic for each step (matching Vue logic)
    const canProceed = (): boolean => {
        switch (step) {
            case 0:
                return Boolean(fileType);
            case 1:
                return Boolean(!error && folder);
            case 2:
                return true; // Advanced options are all optional
            case 3:
                return conversionDone;
            default:
                return false;
        }
    };

    const handleNext = (): void => {
        if (step < 3) {
            setStep(prev => prev + 1);
        }
    };

    const handlePrevious = (): void => {
        if (step > 0) {
            setStep(prev => prev - 1);
        }
    };

    const renderStep = (): React.ReactElement => {
        switch (step) {
            case 0:
                return <FileSelect />;
            case 1:
                return <MainOptions />;
            case 2:
                return <AdvancedOptions />;
            case 3:
                return <OutputWindow />;
            default:
                return <FileSelect />;
        }
    };

    return (
        <Box bg="dark.bg.primary" minH="100vh" display="flex" flexDirection="column">
            <Container maxW="container.lg" flex="1" py={8}>
                <VStack spacing={6} align="stretch">
                    <Header />

                    <Box bg="dark.bg.secondary" p={8} borderRadius="lg" shadow="md" borderWidth="1px" borderColor="dark.border">
                        {renderStep()}
                    </Box>
                </VStack>
            </Container>

            <Footer
                step={step}
                onPrevious={handlePrevious}
                onNext={handleNext}
                canProceed={canProceed()}
                conversionDone={conversionDone}
                conversionError={conversionError}
            />
        </Box>
    );
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
};

export default App;
