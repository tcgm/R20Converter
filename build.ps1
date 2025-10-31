# R20Converter Build Script
# This script builds standalone executables for Windows
# Automatically detects and uses conda if available, otherwise uses venv

param(
    [switch]$Help,
    [switch]$Clean,
    [switch]$SkipClient,
    [switch]$BuildOnly
)

Write-Host "=== R20Converter Build Script ===" -ForegroundColor Cyan
Write-Host ""

# Show help
if ($Help) {
    Write-Host "Usage: .\build.ps1 [-Help] [-Clean] [-SkipClient] [-BuildOnly]" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Options:" -ForegroundColor Yellow
    Write-Host "  -Help        Show this help message"
    Write-Host "  -Clean       Clean build directories before building"
    Write-Host "  -SkipClient  Skip building the client (Vue.js)"
    Write-Host "  -BuildOnly   Only build, don't package"
    Write-Host ""
    exit 0
}

# Get version
Write-Host "Reading version..." -ForegroundColor Yellow
$versionFile = Get-Content "src\version.py" -Raw
if ($versionFile -match 'version\s*=\s*[''"]([^''"]+)[''"]') {
    $version = $matches[1]
    Write-Host "[OK] Version: $version" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Could not read version from src\version.py" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Clean build directories
if ($Clean) {
    Write-Host "Cleaning build directories..." -ForegroundColor Yellow
    @("dist", "build", "windows", 
      "releases\R20Converter-$version-linux",
      "releases\R20Converter-$version-win32",
      "releases\R20Converter-$version-win64") | ForEach-Object {
        if (Test-Path $_) {
            Write-Host "  Removing $_" -ForegroundColor Gray
            Remove-Item -Recurse -Force $_
        }
    }
    Write-Host "[OK] Clean complete" -ForegroundColor Green
    Write-Host ""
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
        Write-Host "Please run .\setup.ps1 first" -ForegroundColor Yellow
        exit 1
    }
} else {
    # Check if venv exists
    if (-not (Test-Path "venv")) {
        Write-Host "[ERROR] Virtual environment not found!" -ForegroundColor Red
        Write-Host "Please run .\setup.ps1 first" -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "Using venv environment" -ForegroundColor Cyan
    
    # Activate virtual environment
    Write-Host "Activating virtual environment..." -ForegroundColor Yellow
    & ".\venv\Scripts\Activate.ps1"
}

# Build client (React + TypeScript)
if (-not $SkipClient) {
    Write-Host ""
    Write-Host "Building client (React + TypeScript)..." -ForegroundColor Cyan
    Push-Location client-react
    
    # Check if node_modules exists and has electron
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] npm install failed" -ForegroundColor Red
            Pop-Location
            exit 1
        }
    } elseif (-not (Test-Path "node_modules/electron")) {
        Write-Host "Electron not found, reinstalling npm dependencies..." -ForegroundColor Yellow
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] npm install failed" -ForegroundColor Red
            Pop-Location
            exit 1
        }
    }
    
    Write-Host "Running npm build..." -ForegroundColor Yellow
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] Client build failed" -ForegroundColor Red
        Pop-Location
        exit 1
    }
    
    Pop-Location
    Write-Host "[OK] React client built successfully" -ForegroundColor Green
} else {
    Write-Host "Skipping client build" -ForegroundColor Yellow
}

# Clean Python cache
Write-Host ""
Write-Host "Cleaning Python cache..." -ForegroundColor Yellow
Get-ChildItem -Path "src" -Include "__pycache__","*.pyc" -Recurse | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "[OK] Cache cleaned" -ForegroundColor Green

# Build with cx_Freeze
Write-Host ""
Write-Host "Building executable with cx_Freeze..." -ForegroundColor Cyan
python setup.py build

if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Build failed" -ForegroundColor Red
    exit 1
}

Write-Host "[OK] Build complete" -ForegroundColor Green

# Package for distribution
if (-not $BuildOnly) {
    Write-Host ""
    Write-Host "Packaging for distribution..." -ForegroundColor Cyan
    
    # Find the build directory
    $buildDir = Get-ChildItem -Path "build" -Directory | Select-Object -First 1
    
    if (-not $buildDir) {
        Write-Host "[ERROR] Build directory not found" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "Found build: $($buildDir.Name)" -ForegroundColor Gray
    
    # Create releases directory
    if (-not (Test-Path "releases")) {
        New-Item -ItemType Directory -Path "releases" | Out-Null
    }
    
    # Determine architecture
    if ($buildDir.Name -match "win-amd64") {
        $archName = "win64"
    } elseif ($buildDir.Name -match "win32") {
        $archName = "win32"
    } else {
        $archName = "windows"
    }
    
    $releaseDir = "releases\R20Converter-$version-$archName"
    
    Write-Host "Moving to: $releaseDir" -ForegroundColor Yellow
    
    # Wait a bit to ensure file handles are released
    Start-Sleep -Seconds 2
    
    if (Test-Path $releaseDir) {
        Remove-Item -Recurse -Force $releaseDir
    }
    
    Move-Item -Path $buildDir.FullName -Destination $releaseDir
    
    Write-Host "[OK] Packaged to: $releaseDir" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Build Complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "Build location: releases\R20Converter-$version-$archName" -ForegroundColor Cyan
Write-Host "Executable: releases\R20Converter-$version-$archName\R20Converter.exe" -ForegroundColor Cyan
Write-Host ""
