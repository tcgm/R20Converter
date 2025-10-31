// Type definitions for eel API exposed from Python backend
// Note: eel functions return functions that return promises: eel.func()()

export interface EelAPI {
    // File/Folder selection
    ask_file: () => () => Promise<string>;
    ask_folder: () => () => Promise<string>;

    // Campaign operations
    getCampaignTitle: (fileType: string, filePath: string) => () => Promise<string>;
    getCampaignSlug: (fileType: string, filePath: string) => () => Promise<string>;
    loadCampaign: (fileType: string, filePath: string) => () => Promise<string | null>;

    // Utility functions
    slugifyString: (text: string) => () => Promise<string>;
    does_folder_exist: (path: string) => () => Promise<boolean>;
    does_file_exist: (path: string) => () => Promise<boolean>;
    getFoundryDirectory: () => () => Promise<string | null>;

    // Conversion
    startConversion: (args: ConversionArgs) => () => Promise<{ message: string; error: boolean }>;

    // Version info
    getVersion: () => () => Promise<string>;

    // Exposed to Python (called from Python side)
    expose: (fn: Function, name: string) => void;
}export interface ConversionArgs {
    // Core settings
    path: string;  // Output path
    zip_file: string;  // Input file path
    json: boolean;  // True if JSON file, false if ZIP
    export_as_module: boolean;  // True for compendium/module, false for world
    campaign_title: string;
    description: string;

    // Passwords and system
    game_system: string;
    gm_password: string;
    player_password: string;

    // Fine tune settings
    restrict_movement: boolean;
    force_hp_for_token_bar1: boolean;
    force_hp_for_token_bar2: boolean;
    scene_padding: number;
    add_walls_around_map: boolean;
    cleanup_scenes: boolean;
    dont_convert_chat: boolean;
    auto_doors: boolean;
    door_color: string | null;
    secret_door_color: string | null;
    minimum_wall_length: number;
    maximum_wall_angle: number;
    folder_as_items: string[];

    // Fog of War options
    enable_fog: boolean;
    disable_fog: boolean;

    // Advanced settings
    dedup_assets: boolean;
    npc_source: string;
    dont_export_actor_items: boolean;
    no_duplicate_actor_items: boolean;
    no_compendium_overwrite: boolean;
    all_backgrounds_as_tiles: boolean;
    disable_archived: boolean;
    use_original_image_urls: boolean;

    // Module-specific settings
    disable_module_journal: boolean;
    disable_module_actors: boolean;
    disable_module_scenes: boolean;
    disable_module_playlists: boolean;
    disable_module_tables: boolean;
    disable_module_decks: boolean;

    // Other options (not used by GUI but required by backend)
    interactive: boolean;
    debug_page: string | null;
    images_as_drawings: boolean;
    fvtt_data_path: string | null;
    max_path: number;
    overwrite: boolean;
}

export interface ConversionOptions {
    // Export type
    exportAsModule: boolean;

    // Title and metadata
    slug: string;
    title: string;
    description: string;

    // Passwords and system
    gameSystem: string;
    gmPassword: string;
    playerPassword: string;

    // Fine tune settings
    restrictMovement: boolean;
    forceHpForTokenBar1: boolean;
    forceHpForTokenBar2: boolean;
    scenePadding: number;
    addWallsAroundMap: boolean;
    cleanupScenes: boolean;
    dontConvertChat: boolean;
    autoDoors: boolean;
    doorColor: string;
    secretDoorColor: string;
    minimumWallLength: number;
    maximumWallAngle: number;
    folderAsItems: string[];

    // Fog of War
    fog: '' | 'enable' | 'disable';

    // Advanced settings
    dedupAssets: boolean;
    npcSource: string;
    exportActorItems: boolean;
    noDuplicateActorItems: boolean;
    noCompendiumOverwrite: boolean;
    allBackgroundsAsTiles: boolean;
    disableArchived: boolean;
    useOriginalImageUrls: boolean;

    // Module-specific settings (only apply when exportAsModule is true)
    disableModuleJournal: boolean;
    disableModuleActors: boolean;
    disableModuleScenes: boolean;
    disableModulePlaylists: boolean;
    disableModuleTables: boolean;
    disableModuleDecks: boolean;
}

export interface LogEntry {
    type: 'info' | 'warning' | 'error' | 'success';
    message: string;
    timestamp: Date;
}

// Extend Window interface to include eel
declare global {
    interface Window {
        eel: EelAPI;
    }
}

export { };
