import React, { useEffect, useState } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Input,
    Button,
    Stack,
    Switch,
    Text,
    Textarea,
    Code,
    Alert,
    AlertIcon,
    FormHelperText,
} from '@chakra-ui/react';
import { useApp } from '../context/AppContext';

const MainOptions: React.FC = () => {
    const {
        folder,
        setFolder,
        campaignTitle,
        campaignSlug,
        foundryDirectory,
        options,
        updateOption,
        setError,
        error,
    } = useApp();

    const [customSlug, setCustomSlug] = useState<string>('');
    const [customTitle, setCustomTitle] = useState<string>('');
    const [slugified, setSlugified] = useState<string>('');

    // Slugify custom name when it changes
    useEffect(() => {
        const slugifyName = async () => {
            if (customSlug) {
                const slugResult = await window.eel.slugifyString(customSlug)();
                setSlugified(slugResult);
            } else {
                setSlugified('');
            }
        };
        slugifyName();
    }, [customSlug]);

    // Update options when title or slug changes
    useEffect(() => {
        updateOption('title', customTitle || campaignTitle);
        updateOption('slug', slugified || campaignSlug);
    }, [customTitle, slugified, campaignTitle, campaignSlug]); // eslint-disable-line react-hooks/exhaustive-deps

    const exportType = options.exportAsModule ? 'Compendium' : 'World';
    const defaultSlug = campaignSlug;
    const defaultTitle = campaignTitle;
    const slug = slugified || defaultSlug;
    const title = customTitle || defaultTitle;

    const finalPath = folder
        ? `${folder}/Data/${options.exportAsModule ? 'modules' : 'worlds'}/${slug}`
        : '';

    // Validate destination folder and game system
    useEffect(() => {
        const validateSettings = async () => {
            if (!finalPath) {
                setError(null);
                return;
            }

            // Check if final path exists
            const pathExists = await window.eel.does_folder_exist(finalPath)() ||
                await window.eel.does_file_exist(finalPath)();
            if (pathExists) {
                setError(`Final destination folder ${finalPath} must not exist.`);
                return;
            }

            // Check if game system exists
            const gameSystem = options.gameSystem || 'dnd5e';
            let systemExists = gameSystem === 'dnd5e';
            if (!systemExists) {
                systemExists = await window.eel.does_file_exist(
                    `${folder}/Data/systems/${gameSystem}/template.json`
                )();
            }
            if (!systemExists) {
                setError(`Game system ${gameSystem} does not exist. Make sure Foundry and the system is installed locally`);
                return;
            }

            setError(null);
        };

        validateSettings();
    }, [finalPath, options.gameSystem, folder, setError]);

    const handleBrowseFolder = async (): Promise<void> => {
        try {
            const path = await window.eel.ask_folder()();
            if (path) {
                const exists = await window.eel.does_folder_exist(path)();
                if (!exists) {
                    setError('Selected folder must exist');
                    return;
                }
                setFolder(path);
            }
        } catch (err) {
            setError(`Failed to select folder: ${err}`);
        }
    };

    return (
        <Box>
            {foundryDirectory && (
                <Alert status="info" mb={4} borderRadius="md" bg="blue.900" borderColor="blue.600" borderWidth="1px">
                    <AlertIcon />
                    <Box>
                        Foundry VTT Data directory was found in{' '}
                        <Code bg="blue.800" p={1}>{foundryDirectory}</Code>
                        {' '}and was automatically selected.
                    </Box>
                </Alert>
            )}

            <Stack spacing={4}>
                <FormControl isRequired>
                    <FormLabel>Destination Directory:</FormLabel>
                    <FormHelperText mb={2}>
                        Select the directory where the new world and assets will be created
                    </FormHelperText>
                    <Stack direction="row" spacing={2}>
                        <Input
                            value={folder}
                            onChange={(e) => setFolder(e.target.value)}
                            placeholder="Select destination folder..."
                            bg="dark.bg.tertiary"
                            isInvalid={!folder && error !== null}
                        />
                        <Button colorScheme="blue" onClick={handleBrowseFolder}>
                            Browse
                        </Button>
                    </Stack>
                </FormControl>

                <FormControl display="flex" alignItems="center">
                    <FormLabel htmlFor="export-module" mb="0" flex="1">
                        Convert into a Compendium?
                        <Text fontSize="sm" color="gray.400" fontWeight="normal">
                            A Compendium conversion will create a Foundry module which needs to be enabled in your existing worlds to access its entities
                        </Text>
                    </FormLabel>
                    <Switch
                        id="export-module"
                        isChecked={options.exportAsModule}
                        onChange={(e) => updateOption('exportAsModule', e.target.checked)}
                        colorScheme="blue"
                    />
                </FormControl>

                <FormControl>
                    <FormLabel>{exportType} URL name:</FormLabel>
                    <FormHelperText mb={2}>
                        Leave empty to use the suggested name for your {exportType.toLowerCase()}: {defaultSlug}
                    </FormHelperText>
                    <Input
                        value={customSlug}
                        onChange={(e) => setCustomSlug(e.target.value)}
                        placeholder={defaultSlug}
                        bg="dark.bg.tertiary"
                    />
                </FormControl>

                {finalPath && (
                    <Box
                        borderWidth="1px"
                        borderColor="blue.600"
                        borderRadius="md"
                        p={3}
                        bg="blue.900"
                    >
                        <Text fontSize="sm" mb={1}>
                            Final {exportType} path is:
                        </Text>
                        <Code bg="blue.800" p={2} borderRadius="md" display="block">
                            {finalPath}
                        </Code>
                    </Box>
                )}

                <FormControl>
                    <FormLabel>{exportType} title:</FormLabel>
                    <FormHelperText mb={2}>
                        Leave empty to use the suggested title from your campaign: {defaultTitle}
                    </FormHelperText>
                    <Input
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        placeholder={defaultTitle}
                        bg="dark.bg.tertiary"
                    />
                </FormControl>

                <FormControl>
                    <FormLabel>{exportType} Description:</FormLabel>
                    <Textarea
                        value={options.description}
                        onChange={(e) => updateOption('description', e.target.value)}
                        placeholder="Enter a description for your campaign..."
                        rows={3}
                        bg="dark.bg.tertiary"
                    />
                </FormControl>

                <FormControl>
                    <FormLabel>Override Game System</FormLabel>
                    <FormHelperText mb={2}>
                        Set the game system name to override the system if different from 'dnd5e' (for example 'pf1' or 'pf2e' or 'wfrp4e'). Note that only dnd5e character sheets will be converted.
                    </FormHelperText>
                    <Input
                        value={options.gameSystem}
                        onChange={(e) => updateOption('gameSystem', e.target.value)}
                        placeholder="dnd5e"
                        bg="dark.bg.tertiary"
                    />
                </FormControl>

                <FormControl>
                    <FormLabel>GM Access Key</FormLabel>
                    <Input
                        type="password"
                        value={options.gmPassword}
                        onChange={(e) => updateOption('gmPassword', e.target.value)}
                        placeholder="Optional..."
                        bg="dark.bg.tertiary"
                    />
                </FormControl>

                <FormControl>
                    <FormLabel>Player Access Key</FormLabel>
                    <Input
                        type="password"
                        value={options.playerPassword}
                        onChange={(e) => updateOption('playerPassword', e.target.value)}
                        placeholder="Optional..."
                        bg="dark.bg.tertiary"
                    />
                </FormControl>
            </Stack>
        </Box>
    );
};

export default MainOptions;
