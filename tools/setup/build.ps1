param([Parameter(Mandatory)][string]$App, [Parameter(Mandatory)][string]$Source, [Parameter(Mandatory)][string]$Out)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$info = (Get-Content (Join-Path $here 'apps.json') -Raw | ConvertFrom-Json).$App
if (-not $info) { throw "Unknown app $App" }
$Source = (Resolve-Path $Source).Path
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path
$work = Join-Path $Out "$App-work"
if (Test-Path $work) { Remove-Item $work -Recurse -Force }
$payload = Join-Path $work 'payload'
New-Item -ItemType Directory -Force $payload | Out-Null

$kind = if ($info.kind) { $info.kind } else { 'script' }
$icon = Join-Path $Source 'assets\icon.ico'
$version = $null
if ($kind -eq 'node') {
    & (Join-Path $Source 'app\store\build-portable.ps1')
    Copy-Item (Join-Path $Source "data\portable\$App\*") $payload -Recurse
    if ([IO.File]::ReadAllText((Join-Path $Source 'app\server\util.js')) -match "APP_VERSION = '(\d+\.\d+\.\d+)") { $version = $Matches[1] }
}
else {
foreach ($f in Get-ChildItem (Join-Path $Source 'app\src') -Filter *.cs) {
    if ([IO.File]::ReadAllText($f.FullName) -match 'AssemblyVersion\("(\d+\.\d+\.\d+)') { $version = $Matches[1] }
}
$files = & git -C $Source ls-files -- "$App.cmd" "app/$App.ps1" assets app/server
if ($LASTEXITCODE -ne 0 -or $files.Count -lt 3) { throw 'Files missing' }
foreach ($f in $files) {
    $to = Join-Path $payload $f
    New-Item -ItemType Directory -Force (Split-Path -Parent $to) | Out-Null
    Copy-Item -LiteralPath (Join-Path $Source $f) $to
}
}
if (-not $version) { throw 'No version' }
if (-not (Test-Path $icon)) {
    $icon = Join-Path $work 'icon.ico'
    $code = @(Get-ChildItem (Join-Path $Source 'app\src') -Filter *.cs | ForEach-Object { [IO.File]::ReadAllText($_.FullName) })
    $cp = New-Object System.CodeDom.Compiler.CompilerParameters
    $cp.GenerateInMemory = $true
    foreach ($r in 'System.dll', 'System.Core.dll', 'System.Drawing.dll', 'System.Windows.Forms.dll', 'System.Xml.dll', 'System.IO.Compression.dll', 'System.IO.Compression.FileSystem.dll') { [void]$cp.ReferencedAssemblies.Add($r) }
    $lib = (New-Object Microsoft.CSharp.CSharpCodeProvider).CompileAssemblyFromSource($cp, [string[]]$code)
    if ($lib.Errors.HasErrors) { throw $lib.Errors[0].ToString() }
    [void]$lib.CompiledAssembly.GetType("$App.Shortcuts").GetMethod('WriteIcon', [Reflection.BindingFlags]'NonPublic, Static').Invoke($null, [object[]]@([string]$icon))
}
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = Join-Path $work 'payload.zip'
[IO.Compression.ZipFile]::CreateFromDirectory($payload, $zip)

$skip = if ($info.shortcutsSkipSetup) { 'true' } else { 'false' }
$mutex = $info.mutex.Replace('\', '\\')
$code = "public static class Info { public const string App = `"$App`"; public const string Version = `"$version`"; public const string Mutex = `"$mutex`"; public static readonly bool ShortcutsSkipSetup = $skip; public static readonly string Kind = `"$kind`"; }"
[IO.File]::WriteAllText((Join-Path $work 'Info.cs'), $code)
$manifest = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0"><assemblyIdentity version="' + $version + '.0" name="NovaFox.' + $App + '.Setup"/><dependency><dependentAssembly><assemblyIdentity type="win32" name="Microsoft.Windows.Common-Controls" version="6.0.0.0" processorArchitecture="*" publicKeyToken="6595b64144ccf1df" language="*"/></dependentAssembly></dependency><trustInfo xmlns="urn:schemas-microsoft-com:asm.v3"><security><requestedPrivileges><requestedExecutionLevel level="asInvoker" uiAccess="false"/></requestedPrivileges></security></trustInfo><compatibility xmlns="urn:schemas-microsoft-com:compatibility.v1"><application><supportedOS Id="{8e0f7a12-bfb3-4fe8-b9a5-48fd50a15a9a}"/></application></compatibility><application xmlns="urn:schemas-microsoft-com:asm.v3"><windowsSettings><dpiAware xmlns="http://schemas.microsoft.com/SMI/2005/WindowsSettings">true</dpiAware></windowsSettings></application></assembly>'
[IO.File]::WriteAllText((Join-Path $work 'app.manifest'), $manifest)

$exe = Join-Path $Out "$App-Setup.exe"
$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
& $csc /nologo /target:winexe /platform:anycpu /optimize+ /langversion:5 /warn:4 /codepage:65001 "/out:$exe" "/win32icon:$icon" "/win32manifest:$(Join-Path $work 'app.manifest')" "/resource:$zip,payload.zip" /reference:System.dll /reference:System.Windows.Forms.dll /reference:System.IO.Compression.dll (Join-Path $here 'Setup.cs') (Join-Path $work 'Info.cs')
if ($LASTEXITCODE -ne 0) { throw 'Compilation failed' }
Remove-Item $work -Recurse -Force
Write-Host "Built: $exe $version ($([math]::Round((Get-Item $exe).Length / 1KB)) KB)"
