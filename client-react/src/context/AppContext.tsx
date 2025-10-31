import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { ConversionOptions, LogEntry } from '../types/eel';

interface AppContextType {
    // App state
    version: string;
    foundryDirectory: string | null;

    // File state
    filePath: string;
    setFilePath: (path: string) => void;
    fileType: string;  // 'ZIP' or 'JSON' or ''
    setFileType: (type: string) => void;

    // Campaign metadata
    campaignTitle: string;
    setCampaignTitle: (title: string) => void;
    campaignSlug: string;
    setCampaignSlug: (slug: string) => void;

    // Options state
    folder: string;
    setFolder: (folder: string) => void;
    options: ConversionOptions;
    updateOption: <K extends keyof ConversionOptions>(key: K, value: ConversionOptions[K]) => void;
    setOptions: (options: ConversionOptions) => void;

    // Conversion state
    conversionDone: boolean;
    setConversionDone: (done: boolean) => void;
    conversionError: boolean;
    setConversionError: (error: boolean) => void;
    debugLog: string;
    setDebugLog: (log: string) => void;
    outputLog: LogEntry[];
    addLogEntry: (type: LogEntry['type'], message: string) => void;

    // Error state
    error: string | null;
    setError: (error: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = (): AppContextType => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

interface AppProviderProps {
    children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
    // App state
    const [version, setVersion] = useState<string>('');
    const [foundryDirectory, setFoundryDirectory] = useState<string | null>(null);

    // File selection state
    const [filePath, setFilePath] = useState<string>('');
    const [fileType, setFileType] = useState<string>('');

    // Campaign metadata
    const [campaignTitle, setCampaignTitle] = useState<string>('');
    const [campaignSlug, setCampaignSlug] = useState<string>('');

    // Options state
    const [folder, setFolder] = useState<string>('');
    const [options, setOptions] = useState<ConversionOptions>({
        // Export type
        exportAsModule: false,

        // Title and metadata
        slug: '',
        title: '',
        description: '',

        // Passwords and system
        gameSystem: 'dnd5e',
        gmPassword: '',
        playerPassword: '',

        // Fine tune settings
        restrictMovement: true,
        forceHpForTokenBar1: true,
        forceHpForTokenBar2: false,
        scenePadding: 0.25,
        addWallsAroundMap: true,
        cleanupScenes: true,
        dontConvertChat: false,
        autoDoors: true,
        doorColor: '',
        secretDoorColor: '',
        minimumWallLength: 0,
        maximumWallAngle: 30,
        folderAsItems: ['Magic Items'],

        // Fog of War
        fog: 'enable',

        // Advanced settings
        dedupAssets: false,
        npcSource: 'Roll 20',
        exportActorItems: false,
        noDuplicateActorItems: false,
        noCompendiumOverwrite: false,
        allBackgroundsAsTiles: false,
        disableArchived: false,
        useOriginalImageUrls: false,

        // Module-specific settings
        disableModuleJournal: false,
        disableModuleActors: false,
        disableModuleScenes: false,
        disableModulePlaylists: false,
        disableModuleTables: false,
        disableModuleDecks: false,
    });

    // Conversion state
    const [conversionDone, setConversionDone] = useState<boolean>(false);
    const [conversionError, setConversionError] = useState<boolean>(false);
    const [debugLog, setDebugLog] = useState<string>('');
    const [outputLog, setOutputLog] = useState<LogEntry[]>([]);

    // Error state
    const [error, setError] = useState<string | null>(null);

    // Load version and foundry directory on mount
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const ver = await window.eel.getVersion()();
                setVersion(ver);

                const dir = await window.eel.getFoundryDirectory()();
                setFoundryDirectory(dir);
                if (dir) {
                    setFolder(dir);
                }
            } catch (err) {
                console.error('Failed to load initial data:', err);
            }
        };
        loadInitialData();
    }, []);

    const updateOption = <K extends keyof ConversionOptions>(
        key: K,
        value: ConversionOptions[K]
    ): void => {
        setOptions(prev => ({ ...prev, [key]: value }));
    };

    const addLogEntry = (type: LogEntry['type'], message: string): void => {
        setOutputLog(prev => [...prev, { type, message, timestamp: new Date() }]);
    };

    const value: AppContextType = {
        // App state
        version,
        foundryDirectory,

        // File state
        filePath,
        setFilePath,
        fileType,
        setFileType,

        // Campaign metadata
        campaignTitle,
        setCampaignTitle,
        campaignSlug,
        setCampaignSlug,

        // Options state
        folder,
        setFolder,
        options,
        updateOption,
        setOptions,

        // Conversion state
        conversionDone,
        setConversionDone,
        conversionError,
        setConversionError,
        debugLog,
        setDebugLog,
        outputLog,
        addLogEntry,

        // Error state
        error,
        setError,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
