import React, { useState } from 'react';
import {
    Box,
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
    FormControl,
    FormLabel,
    Switch,
    Input,
    Stack,
    Text,
    Select,
    Slider,
    SliderTrack,
    SliderFilledTrack,
    SliderThumb,
    Button,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    useDisclosure,
    FormHelperText,
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react';
import { useApp } from '../context/AppContext';

const AdvancedOptions: React.FC = () => {
    const { options, updateOption } = useApp();
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [folderNameToAdd, setFolderNameToAdd] = useState<string>('');
    const [selectedFolder, setSelectedFolder] = useState<string>('');

    const handleAddFolder = () => {
        if (folderNameToAdd) {
            const newFolders = [...options.folderAsItems, folderNameToAdd];
            updateOption('folderAsItems', newFolders);
            setFolderNameToAdd('');
            onClose();
        }
    };

    const handleRemoveFolder = () => {
        if (selectedFolder) {
            const newFolders = options.folderAsItems.filter(f => f !== selectedFolder);
            updateOption('folderAsItems', newFolders);
            setSelectedFolder('');
        }
    };

    return (
        <Box>
            <Box mb={4}>
                <Text mb={2}>Congratulations, you are done with all the hard questions!</Text>
                <Text>
                    You can use the options below to fine tune the resulting world, or you can trust in the default
                    selections and start the conversion right away.
                </Text>
            </Box>

            <Accordion allowMultiple>
                {/* Fine Tune Settings */}
                <AccordionItem>
                    <h2>
                        <AccordionButton _expanded={{ bg: 'blue.900' }}>
                            <Box flex="1" textAlign="left" fontWeight="medium">
                                Fine Tune Settings
                            </Box>
                            <AccordionIcon />
                        </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                        <Stack spacing={4}>
                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="restrictMovement" mb="0" flex="1">
                                    Restrict movement
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Force all the walls to restrict movement, regardless of the page setting in Roll20
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="restrictMovement"
                                    isChecked={options.restrictMovement}
                                    onChange={(e) => updateOption('restrictMovement', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel>Fog of War Exploration</FormLabel>
                                <FormHelperText mb={2}>
                                    Enable or Disable Fog of War Exploration in all scenes with dynamic layers regardless of the Advanced Fog of War setting in Roll20
                                </FormHelperText>
                                <Select
                                    value={options.fog}
                                    onChange={(e) => updateOption('fog', e.target.value as '' | 'enable' | 'disable')}
                                    bg="dark.bg.tertiary"
                                >
                                    <option value="">Keep Roll20 settings</option>
                                    <option value="enable">Enable Fog of War</option>
                                    <option value="disable">Disable Fog of War</option>
                                </Select>
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="forceHpForTokenBar1" mb="0" flex="1">
                                    Set HP for token Bar 1
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Force Bar 1 of all tokens to represent the character's HP attribute
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="forceHpForTokenBar1"
                                    isChecked={options.forceHpForTokenBar1}
                                    onChange={(e) => updateOption('forceHpForTokenBar1', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="forceHpForTokenBar2" mb="0" flex="1">
                                    Set HP for token Bar 2
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Force Bar 2 of all tokens to represent the character's HP attribute
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="forceHpForTokenBar2"
                                    isChecked={options.forceHpForTokenBar2}
                                    onChange={(e) => updateOption('forceHpForTokenBar2', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel>Scene Padding</FormLabel>
                                <FormHelperText mb={2}>
                                    Sets a 'side table' padding area around each scene.
                                </FormHelperText>
                                <Stack direction="row" spacing={4} alignItems="center">
                                    <Slider
                                        value={options.scenePadding}
                                        onChange={(val) => updateOption('scenePadding', val)}
                                        min={0}
                                        max={0.5}
                                        step={0.05}
                                        flex="1"
                                    >
                                        <SliderTrack>
                                            <SliderFilledTrack />
                                        </SliderTrack>
                                        <SliderThumb />
                                    </Slider>
                                    <Text minW="60px">{(options.scenePadding * 100).toFixed(0)}%</Text>
                                </Stack>
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="addWallsAroundMap" mb="0" flex="1">
                                    Add walls around the map
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Add 4 walls to enclose the map and cut off view/movement to the side table
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="addWallsAroundMap"
                                    isChecked={options.addWallsAroundMap}
                                    onChange={(e) => updateOption('addWallsAroundMap', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="cleanupScenes" mb="0" flex="1">
                                    Clean up the scenes
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Remove any tiles, tokens or walls that are outside of a scene's boundary
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="cleanupScenes"
                                    isChecked={options.cleanupScenes}
                                    onChange={(e) => updateOption('cleanupScenes', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="dontConvertChat" mb="0" flex="1">
                                    Don't convert chat history
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Disable converting the chat and leave the chat log empty
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="dontConvertChat"
                                    isChecked={options.dontConvertChat}
                                    onChange={(e) => updateOption('dontConvertChat', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="autoDoors" mb="0" flex="1">
                                    Automatically detect doors from walls
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Automatically detect which walls represent doors or secret doors based on the occurrence of that wall's color in the dynamic layer
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="autoDoors"
                                    isChecked={options.autoDoors}
                                    onChange={(e) => updateOption('autoDoors', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl isDisabled={options.autoDoors}>
                                <FormLabel>Custom Door Color</FormLabel>
                                <FormHelperText mb={2}>
                                    Sets the exact color string of the dynamic lighting walls to convert into doors. For example, set it to '#ff0000' to consider Red walls as doors.
                                </FormHelperText>
                                <Input
                                    value={options.doorColor}
                                    onChange={(e) => updateOption('doorColor', e.target.value)}
                                    placeholder="#ff0000"
                                    bg="dark.bg.tertiary"
                                />
                            </FormControl>

                            <FormControl isDisabled={options.autoDoors}>
                                <FormLabel>Custom Secret Door Color</FormLabel>
                                <FormHelperText mb={2}>
                                    Sets the exact color string of the dynamic lighting walls to convert into secret doors.
                                </FormHelperText>
                                <Input
                                    value={options.secretDoorColor}
                                    onChange={(e) => updateOption('secretDoorColor', e.target.value)}
                                    placeholder="#0000ff"
                                    bg="dark.bg.tertiary"
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel>Minimum Wall Length</FormLabel>
                                <FormHelperText mb={2}>
                                    Minimum distance for walls (in pixels). If a wall is smaller and part of a longer chain of walls, it will get merged with the adjacent wall.
                                    This is useful if there are a lot of small/jagged walls or freehand-drawn walls such as in large caves (Set to 0 to disable it)
                                </FormHelperText>
                                <NumberInput
                                    value={options.minimumWallLength}
                                    onChange={(_, val) => updateOption('minimumWallLength', val)}
                                    min={0}
                                    max={70}
                                >
                                    <NumberInputField bg="dark.bg.tertiary" />
                                    <NumberInputStepper>
                                        <NumberIncrementStepper />
                                        <NumberDecrementStepper />
                                    </NumberInputStepper>
                                </NumberInput>
                            </FormControl>

                            <FormControl>
                                <FormLabel>Maximum Wall Angle</FormLabel>
                                <FormHelperText mb={2}>
                                    Maximum angle (in degrees) between walls before they are merged (when above option is used).
                                    This is to prevent small walls at high angles (a small triangle or U shape) from being merged and becoming a line that cuts through the map.
                                    Note that the angle here is related to a straight line, so a maximum angle of 30 means an angle between 150 and 210 degrees between the 3 points.
                                </FormHelperText>
                                <NumberInput
                                    value={options.maximumWallAngle}
                                    onChange={(_, val) => updateOption('maximumWallAngle', val)}
                                    min={0}
                                    max={90}
                                >
                                    <NumberInputField bg="dark.bg.tertiary" />
                                    <NumberInputStepper>
                                        <NumberIncrementStepper />
                                        <NumberDecrementStepper />
                                    </NumberInputStepper>
                                </NumberInput>
                            </FormControl>

                            <FormControl>
                                <FormLabel>Export Folder contents as Loot Items</FormLabel>
                                <FormHelperText mb={2}>
                                    Converts each entry in a journal folder into items. Useful for 'Magic Items' folders.
                                </FormHelperText>
                                <Select
                                    size="md"
                                    value={selectedFolder}
                                    onChange={(e) => setSelectedFolder(e.target.value)}
                                    bg="dark.bg.tertiary"
                                    mb={2}
                                >
                                    <option value="">Select a folder...</option>
                                    {options.folderAsItems.map((folder) => (
                                        <option key={folder} value={folder}>
                                            {folder}
                                        </option>
                                    ))}
                                </Select>
                                <Stack direction="row" spacing={2}>
                                    <Button colorScheme="blue" size="sm" onClick={onOpen}>
                                        Add Folder
                                    </Button>
                                    <Button
                                        colorScheme="red"
                                        size="sm"
                                        onClick={handleRemoveFolder}
                                        isDisabled={!selectedFolder}
                                    >
                                        Remove Selection
                                    </Button>
                                </Stack>
                            </FormControl>
                        </Stack>
                    </AccordionPanel>
                </AccordionItem>

                {/* Advanced Settings */}
                <AccordionItem>
                    <h2>
                        <AccordionButton _expanded={{ bg: 'blue.900' }}>
                            <Box flex="1" textAlign="left" fontWeight="medium">
                                Advanced Settings
                            </Box>
                            <AccordionIcon />
                        </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                        <Stack spacing={4}>
                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="dedupAssets" mb="0" flex="1">
                                    Deduplicate asset files
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Use unique file names for all assets. This will prevent duplicate files from being created, decreasing storage usage, at the expense of folder organization.
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="dedupAssets"
                                    isChecked={options.dedupAssets}
                                    onChange={(e) => updateOption('dedupAssets', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel>NPC Source</FormLabel>
                                <FormHelperText mb={2}>
                                    Source reference for NPC actors (displayed in the character sheet)
                                </FormHelperText>
                                <Input
                                    value={options.npcSource}
                                    onChange={(e) => updateOption('npcSource', e.target.value)}
                                    bg="dark.bg.tertiary"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="exportActorItems" mb="0" flex="1">
                                    Export actor items into individual item entities
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Items from actors will be exported as individual Entity Items.
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="exportActorItems"
                                    isChecked={options.exportActorItems}
                                    onChange={(e) => updateOption('exportActorItems', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="noDuplicateActorItems" mb="0" flex="1">
                                    Don't create duplicate actor items
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        This option causes items with the same name from different actors to be exported under a single item. The first processed actor with the item of that name gets their item in the item entities (remember that a Dragon's Bite attack is not the same as a spider's Bite attack).
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="noDuplicateActorItems"
                                    isChecked={options.noDuplicateActorItems}
                                    onChange={(e) => updateOption('noDuplicateActorItems', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="noCompendiumOverwrite" mb="0" flex="1">
                                    Trust FVTT Compendiums more than Roll20 sheet data
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        If enabled, items, feats and spells found in the Game System's Compendiums will not be overwritten with custom description/damage/etc.. from the Roll20 data.
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="noCompendiumOverwrite"
                                    isChecked={options.noCompendiumOverwrite}
                                    onChange={(e) => updateOption('noCompendiumOverwrite', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="allBackgroundsAsTiles" mb="0" flex="1">
                                    Set all backgrounds as tiles
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Sets all page map images as tiles rather than setting them as the scene's background
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="allBackgroundsAsTiles"
                                    isChecked={options.allBackgroundsAsTiles}
                                    onChange={(e) => updateOption('allBackgroundsAsTiles', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>

                            {!options.exportAsModule && (
                                <FormControl display="flex" alignItems="center">
                                    <FormLabel htmlFor="disableArchived" mb="0" flex="1">
                                        Don't use an Archived folder
                                        <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                            Disable the automatic move of archived scenes/handouts/characters to an Archived folder.
                                        </Text>
                                    </FormLabel>
                                    <Switch
                                        id="disableArchived"
                                        isChecked={options.disableArchived}
                                        onChange={(e) => updateOption('disableArchived', e.target.checked)}
                                        colorScheme="blue"
                                    />
                                </FormControl>
                            )}

                            {options.exportAsModule && (
                                <>
                                    <FormControl display="flex" alignItems="center">
                                        <FormLabel htmlFor="disableModuleJournal" mb="0" flex="1">
                                            Disable Journal Conversion
                                            <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                                Disable conversion of Journal entries in the compendium module
                                            </Text>
                                        </FormLabel>
                                        <Switch
                                            id="disableModuleJournal"
                                            isChecked={options.disableModuleJournal}
                                            onChange={(e) => updateOption('disableModuleJournal', e.target.checked)}
                                            colorScheme="blue"
                                        />
                                    </FormControl>

                                    <FormControl display="flex" alignItems="center">
                                        <FormLabel htmlFor="disableModuleActors" mb="0" flex="1">
                                            Disable Actors Conversion
                                            <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                                Disable conversion of Actor entries in the compendium module
                                            </Text>
                                        </FormLabel>
                                        <Switch
                                            id="disableModuleActors"
                                            isChecked={options.disableModuleActors}
                                            onChange={(e) => updateOption('disableModuleActors', e.target.checked)}
                                            colorScheme="blue"
                                        />
                                    </FormControl>

                                    <FormControl display="flex" alignItems="center">
                                        <FormLabel htmlFor="disableModuleScenes" mb="0" flex="1">
                                            Disable Scenes Conversion
                                            <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                                Disable conversion of Scenes entries in the compendium module
                                            </Text>
                                        </FormLabel>
                                        <Switch
                                            id="disableModuleScenes"
                                            isChecked={options.disableModuleScenes}
                                            onChange={(e) => updateOption('disableModuleScenes', e.target.checked)}
                                            colorScheme="blue"
                                        />
                                    </FormControl>

                                    <FormControl display="flex" alignItems="center">
                                        <FormLabel htmlFor="disableModulePlaylists" mb="0" flex="1">
                                            Disable Playlists Conversion
                                            <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                                Disable conversion of Playlists entries in the compendium module
                                            </Text>
                                        </FormLabel>
                                        <Switch
                                            id="disableModulePlaylists"
                                            isChecked={options.disableModulePlaylists}
                                            onChange={(e) => updateOption('disableModulePlaylists', e.target.checked)}
                                            colorScheme="blue"
                                        />
                                    </FormControl>

                                    <FormControl display="flex" alignItems="center">
                                        <FormLabel htmlFor="disableModuleTables" mb="0" flex="1">
                                            Disable Tables Conversion
                                            <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                                Disable conversion of Tables entries in the compendium module
                                            </Text>
                                        </FormLabel>
                                        <Switch
                                            id="disableModuleTables"
                                            isChecked={options.disableModuleTables}
                                            onChange={(e) => updateOption('disableModuleTables', e.target.checked)}
                                            colorScheme="blue"
                                        />
                                    </FormControl>

                                    <FormControl display="flex" alignItems="center">
                                        <FormLabel htmlFor="disableModuleDecks" mb="0" flex="1">
                                            Disable Decks Conversion
                                            <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                                Disable conversion of Decks entries in the compendium module
                                            </Text>
                                        </FormLabel>
                                        <Switch
                                            id="disableModuleDecks"
                                            isChecked={options.disableModuleDecks}
                                            onChange={(e) => updateOption('disableModuleDecks', e.target.checked)}
                                            colorScheme="blue"
                                        />
                                    </FormControl>
                                </>
                            )}

                            <FormControl display="flex" alignItems="center">
                                <FormLabel htmlFor="useOriginalImageUrls" mb="0" flex="1">
                                    Use original image URLs for path
                                    <Text fontSize="sm" color="gray.400" fontWeight="normal">
                                        Do not copy images to the world folder but use the original Roll20 URL instead. (NOT recommended due to CORS issues and image resolution paths)
                                    </Text>
                                </FormLabel>
                                <Switch
                                    id="useOriginalImageUrls"
                                    isChecked={options.useOriginalImageUrls}
                                    onChange={(e) => updateOption('useOriginalImageUrls', e.target.checked)}
                                    colorScheme="blue"
                                />
                            </FormControl>
                        </Stack>
                    </AccordionPanel>
                </AccordionItem>
            </Accordion>

            {/* Modal for adding folders */}
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent bg="dark.bg.secondary">
                    <ModalHeader>Export folder contents as Items</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Text mb={3}>
                            Enter the name of the folder you want to export all of its handouts into Items
                        </Text>
                        <Input
                            value={folderNameToAdd}
                            onChange={(e) => setFolderNameToAdd(e.target.value)}
                            placeholder="Folder name..."
                            bg="dark.bg.tertiary"
                        />
                    </ModalBody>
                    <ModalFooter>
                        <Button colorScheme="blue" mr={3} onClick={handleAddFolder}>
                            Add
                        </Button>
                        <Button variant="ghost" onClick={onClose}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );
};

export default AdvancedOptions;
