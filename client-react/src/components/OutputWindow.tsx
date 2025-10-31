import React, { useEffect, useRef, useState } from 'react';
import {
    Box,
    VStack,
    Text,
    Textarea,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    useDisclosure,
} from '@chakra-ui/react';
import { useApp } from '../context/AppContext';
import { ConversionArgs } from '../types/eel';

const OutputWindow: React.FC = () => {
    const {
        filePath,
        fileType,
        folder,
        campaignTitle,
        options,
        debugLog,
        setDebugLog,
        conversionDone,
        setConversionDone,
        conversionError,
        setConversionError,
    } = useApp();

    const [message, setMessage] = useState<string>('');
    const { isOpen: isModalOpen, onOpen: onModalOpen, onClose: onModalClose } = useDisclosure();
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const debugLogRef = useRef<string>(debugLog);

    // Keep ref in sync with state
    useEffect(() => {
        debugLogRef.current = debugLog;
    }, [debugLog]);

    // Auto-scroll to bottom when log updates
    useEffect(() => {
        if (textareaRef.current) {
            const textarea = textareaRef.current;
            const autoScroll = textarea.scrollTop + textarea.clientHeight + 25 >= textarea.scrollHeight;
            if (autoScroll) {
                textarea.scrollTop = textarea.scrollHeight;
            }
        }
    }, [debugLog]);

    // Show modal when conversion is done
    useEffect(() => {
        if (conversionDone) {
            onModalOpen();
        }
    }, [conversionDone, onModalOpen]);

    // Expose log functions to Python
    useEffect(() => {
        const appendLog = (text: string): void => {
            setDebugLog(debugLogRef.current + text);
        };

        const logInfo = (text: string): void => {
            console.log(text);
            setDebugLog(debugLogRef.current + text + '\n');
        };

        // Expose all logging functions (logInfo, logWarning, logError all use same handler)
        window.eel.expose(appendLog, 'appendLog');
        window.eel.expose(logInfo, 'logInfo');
        window.eel.expose(logInfo, 'logWarning');
        window.eel.expose(logInfo, 'logError');
    }, [setDebugLog]);

    // Start conversion when component mounts
    useEffect(() => {
        const startConversion = async (): Promise<void> => {
            try {
                const outputPath = `${folder}/Data/${options.exportAsModule ? 'modules' : 'worlds'}/${options.slug}`;

                const args: ConversionArgs = {
                    // Core settings
                    path: outputPath,
                    zip_file: filePath,
                    json: fileType === 'JSON',
                    export_as_module: options.exportAsModule,
                    campaign_title: options.title || campaignTitle,
                    description: options.description,

                    // Passwords and system
                    game_system: options.gameSystem,
                    gm_password: options.gmPassword,
                    player_password: options.playerPassword,

                    // Fine tune settings
                    restrict_movement: options.restrictMovement,
                    force_hp_for_token_bar1: options.forceHpForTokenBar1,
                    force_hp_for_token_bar2: options.forceHpForTokenBar2,
                    scene_padding: options.scenePadding,
                    add_walls_around_map: options.addWallsAroundMap,
                    cleanup_scenes: options.cleanupScenes,
                    dont_convert_chat: options.dontConvertChat,
                    auto_doors: options.autoDoors,
                    door_color: options.doorColor || null,
                    secret_door_color: options.secretDoorColor || null,
                    minimum_wall_length: options.minimumWallLength,
                    maximum_wall_angle: options.maximumWallAngle,
                    folder_as_items: options.folderAsItems,

                    // Fog of War options
                    enable_fog: options.fog === 'enable',
                    disable_fog: options.fog === 'disable',

                    // Advanced settings
                    dedup_assets: options.dedupAssets,
                    npc_source: options.npcSource,
                    dont_export_actor_items: !options.exportActorItems,
                    no_duplicate_actor_items: options.noDuplicateActorItems,
                    no_compendium_overwrite: options.noCompendiumOverwrite,
                    all_backgrounds_as_tiles: options.allBackgroundsAsTiles,
                    disable_archived: options.disableArchived,
                    use_original_image_urls: options.useOriginalImageUrls,

                    // Module-specific settings
                    disable_module_journal: options.disableModuleJournal,
                    disable_module_actors: options.disableModuleActors,
                    disable_module_scenes: options.disableModuleScenes,
                    disable_module_playlists: options.disableModulePlaylists,
                    disable_module_tables: options.disableModuleTables,
                    disable_module_decks: options.disableModuleDecks,

                    // Other options (not used by GUI but required by backend)
                    interactive: false,
                    debug_page: null,
                    images_as_drawings: false,
                    fvtt_data_path: null,
                    max_path: 255,
                    overwrite: false,
                };

                const result = await window.eel.startConversion(args)();
                setMessage(result.message.replace(/\n/g, '<br/>'));
                setConversionError(result.error);
                setConversionDone(true);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : String(err);
                setMessage(`Conversion failed: ${errorMessage}`);
                setConversionError(true);
                setConversionDone(true);
            }
        };

        startConversion();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Empty dependency array - only run once on mount

    const modalTitle = conversionError ? 'Error converting campaign' : 'Conversion completed!';

    return (
        <Box>
            <Text fontSize="lg" mb={4} fontWeight="medium">
                Converting campaign {campaignTitle}
            </Text>

            <Textarea
                ref={textareaRef}
                value={debugLog}
                isReadOnly
                rows={15}
                fontFamily="monospace"
                fontSize="sm"
                resize="none"
                bg="dark.bg.tertiary"
                borderColor="dark.border"
            />

            <Modal isOpen={isModalOpen} onClose={onModalClose} size="lg">
                <ModalOverlay />
                <ModalContent bg="dark.bg.secondary">
                    <ModalHeader>{modalTitle}</ModalHeader>
                    <ModalBody>
                        <Box dangerouslySetInnerHTML={{ __html: message }} />
                    </ModalBody>
                    <ModalFooter>
                        <Button colorScheme={conversionError ? 'red' : 'green'} onClick={onModalClose}>
                            OK
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );
};

export default OutputWindow;
