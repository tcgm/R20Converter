import React, { useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Stack,
    Button,
    Input,
    Text,
    Alert,
    AlertIcon,
    Link,
} from '@chakra-ui/react';
import { useApp } from '../context/AppContext';

const FileSelect: React.FC = () => {
    const {
        filePath,
        setFilePath,
        fileType,
        setFileType,
        setError,
        setCampaignTitle,
        setCampaignSlug,
        updateOption
    } = useApp();

    useEffect(() => {
        const loadCampaignData = async () => {
            if (!filePath) return;

            try {
                // Detect file type
                let detectedType = '';
                if (filePath.toLowerCase().endsWith('.zip')) {
                    detectedType = 'ZIP';
                } else if (filePath.toLowerCase().endsWith('.json')) {
                    detectedType = 'JSON';
                }

                if (!detectedType) {
                    setError('Invalid file type. Please select a ZIP or JSON file.');
                    return;
                }

                setFileType(detectedType);

                // Load campaign and validate
                const error = await window.eel.loadCampaign(detectedType, filePath)();
                if (error) {
                    setError(error);
                    setFilePath('');
                    setFileType('');
                    return;
                }

                setError(null);

                // Load campaign title and slug
                const title = await window.eel.getCampaignTitle(detectedType, filePath)();
                const slug = await window.eel.getCampaignSlug(detectedType, filePath)();

                setCampaignTitle(title);
                setCampaignSlug(slug);
                updateOption('title', title);
                updateOption('slug', slug);
            } catch (err) {
                setError(`Failed to load campaign: ${err}`);
                setFilePath('');
                setFileType('');
            }
        };

        loadCampaignData();
    }, [filePath]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleBrowse = async (): Promise<void> => {
        try {
            const path = await window.eel.ask_file()();
            if (path) {
                setFilePath(path);
            }
        } catch (err) {
            setError(`Failed to select file: ${err}`);
        }
    };

    return (
        <Box>
            <Text fontSize="lg" mb={4}>
                Please select the file you exported with{' '}
                <Link
                    href="https://github.com/kakaroto/R20Exporter"
                    isExternal
                    color="blue.400"
                    textDecoration="underline"
                >
                    R20Exporter
                </Link>.
            </Text>

            <FormControl mb={4}>
                <FormLabel>Exported campaign file:</FormLabel>
                <Text fontSize="sm" color="gray.400" mb={2}>
                    Select the ZIP file or JSON file export of your Roll20 campaign.
                </Text>
                <Stack direction="row" spacing={2}>
                    <Input
                        value={filePath}
                        placeholder="Select a file..."
                        isReadOnly
                        bg="dark.bg.tertiary"
                    />
                    <Button colorScheme="blue" onClick={handleBrowse}>
                        Browse
                    </Button>
                </Stack>
            </FormControl>

            {fileType && (
                <Alert status="success" borderRadius="md" bg="green.900" borderColor="green.600" borderWidth="1px">
                    <AlertIcon />
                    You have selected a {fileType} file.
                </Alert>
            )}

            {!fileType && filePath && (
                <Alert status="warning" borderRadius="md" bg="yellow.900" borderColor="yellow.600" borderWidth="1px">
                    <AlertIcon />
                    Invalid file. Please select a valid ZIP or JSON file to continue.
                </Alert>
            )}

            {!filePath && (
                <Text color="gray.400" fontSize="sm">
                    Please select a valid file to continue
                </Text>
            )}
        </Box>
    );
};

export default FileSelect;
