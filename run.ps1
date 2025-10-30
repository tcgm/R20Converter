# R20Converter Run Script
# This script runs the R20Converter application in development mode
# Automatically detects and uses conda if available, otherwise uses venv

param(
    [switch]$Help,
    [switch]$GUI,
    [string]$Args
)

Write-Host "=== R20Converter Runner ===" -ForegroundColor Cyan
Write-Host ""

# Show help
if ($Help) {
    Write-Host "Usage: .\run.ps1 [-Help] [-GUI] [-Args '<arguments>']" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Options:" -ForegroundColor Yellow
    Write-Host "  -Help       Show this help message"
    Write-Host "  -GUI        Force GUI mode"
    Write-Host "  -Args       Pass arguments to R20Converter (use quotes)"
    Write-Host ""
    Write-Host "Examples:" -ForegroundColor Yellow
    Write-Host "  .\run.ps1                    # Run in GUI mode"
    Write-Host "  .\run.ps1 -GUI               # Explicitly run in GUI mode"
    Write-Host "  .\run.ps1 -Args '--help'     # Show R20Converter help"
    Write-Host ""
    exit 0
}

$envName = "r20converter"
$useConda = $false

# Check if conda is available
try {
    $condaVersion = conda --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $useConda = $true
    }
} catch {
    # Conda not available, will use venv
}

if ($useConda) {
    # Check if conda environment exists
    $condaEnvs = conda env list 2>&1 | Out-String
    if ($condaEnvs -match $envName) {
        Write-Host "Using conda environment '$envName'" -ForegroundColor Cyan
        
        # Activate conda environment
        Write-Host "Activating conda environment..." -ForegroundColor Yellow
        conda activate $envName
        
    } else {
        Write-Host "[ERROR] Conda environment '$envName' not found!" -ForegroundColor Red
        Write-Host "Please run .\setup.ps1 first to set up the environment" -ForegroundColor Yellow
        exit 1
    }
} else {
    # Check if venv exists
    if (-not (Test-Path "venv")) {
        Write-Host "[ERROR] Virtual environment not found!" -ForegroundColor Red
        Write-Host "Please run .\setup.ps1 first to set up the environment" -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "Using venv environment" -ForegroundColor Cyan
    
    # Activate virtual environment
    Write-Host "Activating virtual environment..." -ForegroundColor Yellow
    & ".\venv\Scripts\Activate.ps1"
}

# Check if Python packages are installed
Write-Host "Checking dependencies..." -ForegroundColor Yellow
$pipList = pip list 2>&1 | Out-String
if ($pipList -notmatch "eel" -or $pipList -notmatch "pillow") {
    Write-Host "[ERROR] Dependencies not found!" -ForegroundColor Red
    Write-Host "Please run .\setup.ps1 first to install dependencies" -ForegroundColor Yellow
    exit 1
}

Write-Host "[OK] Dependencies found" -ForegroundColor Green
Write-Host ""

# Run the application
Write-Host "Starting R20Converter..." -ForegroundColor Cyan
Write-Host ""

if ($GUI) {
    python src/main.py
} elseif ($Args) {
    Invoke-Expression "python src/main.py $Args"
} else {
    python src/main.py
}

Write-Host ""
Write-Host "R20Converter closed." -ForegroundColor Cyan
