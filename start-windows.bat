@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0" || exit /b 1
for %%F in (server.js lib\setup.js package-lock.json) do if not exist "%%F" goto incomplete

rem Reuse Node only if it can load the ES module used by the TikTok connector.
for %%F in (node.exe) do set "NODE_BIN=%%~$PATH:F"
if defined NODE_BIN (
  "%NODE_BIN%" -e "process.exit(process.features.require_module && ['x64','arm64'].includes(process.arch) ? 0 : 1)" >nul 2>&1
  if not errorlevel 1 if errorlevel 0 goto setup
)

rem Keep the verified executable private to this user. Never change Windows PATH.
set "ARCH=%PROCESSOR_ARCHITECTURE%"
if defined PROCESSOR_ARCHITEW6432 set "ARCH=%PROCESSOR_ARCHITEW6432%"
set "NODE_VERSION=24.24.0"
if /i "%ARCH%"=="ARM64" (
  set "ARCH=arm64"
  set "DIGEST=d195496fd982b3eb399836039a4e94a110c887aa500d33ac3e4c0a4f347de096"
) else if /i "%ARCH%"=="AMD64" (
  set "ARCH=x64"
  set "DIGEST=48d1892809ac34d21aed7b21b3fbf6d6a4273b34a6637215e02f2d8fcefcb38e"
) else (
  echo StreamSay needs 64-bit Windows on an Intel, AMD or ARM computer.
  goto failed
)
set "NODE_BIN=%LOCALAPPDATA%\StreamSay\node-v%NODE_VERSION%-%ARCH%\node.exe"
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -NonInteractive -Command ^
  "$ErrorActionPreference = 'Stop'; $dest = $env:NODE_BIN; $dir = Split-Path -Parent $dest;" ^
  "if ((Test-Path -LiteralPath $dest) -and (Get-FileHash -LiteralPath $dest -Algorithm SHA256).Hash -eq $env:DIGEST) { exit 0 };" ^
  "Write-Host 'Downloading Node.js for StreamSay...'; [void][IO.Directory]::CreateDirectory($dir);" ^
  "$temp = Join-Path $dir ([IO.Path]::GetRandomFileName()); try {" ^
  "  $url = 'https://nodejs.org/dist/v' + $env:NODE_VERSION + '/win-' + $env:ARCH + '/node.exe';" ^
  "  & ($env:SystemRoot + '\System32\curl.exe') -q -fsSL --proto '=https' --retry 2 --connect-timeout 15 --max-time 300 -o $temp $url;" ^
  "  if ($LASTEXITCODE -ne 0 -or (Get-FileHash -LiteralPath $temp -Algorithm SHA256).Hash -ne $env:DIGEST) { throw 'Could not download and verify Node.js.' };" ^
  "  Move-Item -LiteralPath $temp -Destination $dest -Force" ^
  "} finally { if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Force } }"
if errorlevel 1 goto setupFailed

:setup
"%NODE_BIN%" lib\setup.js
if errorlevel 1 goto setupFailed
set "STREAMSAY_DESKTOP_LAUNCH=1"
"%NODE_BIN%" server.js
if errorlevel 1 goto failed
exit /b 0

:incomplete
echo Extract the entire StreamSay ZIP and keep its files together.
goto failed

:setupFailed
echo Setup stopped. Check your connection and disk space, then open StreamSay again.
:failed
if not defined STREAMSAY_NO_BROWSER pause
exit /b 1
