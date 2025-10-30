# R20Converter Setup Script
# This script sets up the development environment
# Automatically detects and uses conda if available, otherwise uses venv

Write-Host "=== R20Converter Setup ===" -ForegroundColor Cyan
Write-Host ""

$envName = "r20converter"
$useConda = $false
$skipSetup = $false

# Check if conda is available
try {
    $condaVersion = conda --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Found conda: $condaVersion" -ForegroundColor Green
        $useConda = $true
    }
} catch {
    # Conda not available, will use venv
}

if ($useConda) {
    Write-Host "Will use conda for environment management" -ForegroundColor Cyan
    
    # Check if conda environment exists
    $condaEnvs = conda env list 2>&1 | Out-String
    if ($condaEnvs -match $envName) {
        Write-Host "[OK] Conda environment '$envName' already exists" -ForegroundColor Green
        $recreate = Read-Host "Do you want to recreate it? (y/N)"
        if ($recreate -eq "y" -or $recreate -eq "Y") {
            Write-Host "Removing existing conda environment..." -ForegroundColor Yellow
            conda env remove -n $envName -y
        } else {
            Write-Host "Using existing conda environment" -ForegroundColor Green
            $skipSetup = $true
        }
    }
    
    if (-not $skipSetup) {
        Write-Host ""
        Write-Host "Creating conda environment '$envName'..." -ForegroundColor Yellow
        conda create -n $envName python=3.8 -y
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] Failed to create conda environment" -ForegroundColor Red
            exit 1
        }
        Write-Host "[OK] Conda environment created" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "Activating conda environment..." -ForegroundColor Yellow
    conda activate $envName
    
    if (-not $skipSetup) {
        # Upgrade pip
        Write-Host ""
        Write-Host "Upgrading pip..." -ForegroundColor Yellow
        python -m pip install --upgrade pip
        
        # Install requirements
        Write-Host ""
        Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
        pip install -r requirements.txt
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] Failed to install dependencies" -ForegroundColor Red
            exit 1
        }
    }
    
    Write-Host ""
    Write-Host "[OK] Setup complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "To activate the environment in the future, run:" -ForegroundColor Cyan
    Write-Host "  conda activate $envName" -ForegroundColor White
    
} else {
    Write-Host "Conda not found, will use venv" -ForegroundColor Cyan
    
    # Check if Python is available
    try {
        $pythonVersion = python --version 2>&1
        Write-Host "[OK] Found: $pythonVersion" -ForegroundColor Green
    } catch {
        Write-Host "[ERROR] Python not found. Please install Python 3.6 or later." -ForegroundColor Red
        exit 1
    }
    
    # Check if venv exists
    if (Test-Path "venv") {
        Write-Host "[OK] Virtual environment already exists" -ForegroundColor Green
        $createVenv = Read-Host "Do you want to recreate it? (y/N)"
        if ($createVenv -eq "y" -or $createVenv -eq "Y") {
            Write-Host "Removing existing virtual environment..." -ForegroundColor Yellow
            Remove-Item -Recurse -Force "venv"
        } else {
            Write-Host "Using existing virtual environment" -ForegroundColor Green
            $skipSetup = $true
        }
    }
    
    # Create virtual environment
    if (-not $skipSetup) {
        Write-Host ""
        Write-Host "Creating virtual environment..." -ForegroundColor Yellow
        python -m venv venv
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] Failed to create virtual environment" -ForegroundColor Red
            exit 1
        }
        Write-Host "[OK] Virtual environment created" -ForegroundColor Green
    }
    
    # Activate virtual environment
    Write-Host ""
    Write-Host "Activating virtual environment..." -ForegroundColor Yellow
    & ".\venv\Scripts\Activate.ps1"
    
    if (-not $skipSetup) {
        # Upgrade pip
        Write-Host ""
        Write-Host "Upgrading pip..." -ForegroundColor Yellow
        python -m pip install --upgrade pip
        
        # Install requirements
        Write-Host ""
        Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
        pip install -r requirements.txt
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "[ERROR] Failed to install dependencies" -ForegroundColor Red
            exit 1
        }
    }
    
    Write-Host ""
    Write-Host "[OK] Setup complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "To activate the environment in the future, run:" -ForegroundColor Cyan
    Write-Host "  .\venv\Scripts\Activate.ps1" -ForegroundColor White
}

Write-Host ""
Write-Host "To run the application:" -ForegroundColor Cyan
Write-Host "  .\run.ps1" -ForegroundColor White
Write-Host ""
Write-Host "To build the application:" -ForegroundColor Cyan
Write-Host "  .\build.ps1" -ForegroundColor White
Write-Host ""
