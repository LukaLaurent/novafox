param([Parameter(Mandatory)][string]$App, [Parameter(Mandatory)][string]$Exe, [Parameter(Mandatory)][string]$Shots)
$ErrorActionPreference = 'Stop'
if (-not $env:GITHUB_ACTIONS) { throw 'This test installs the app for real, run it on a throwaway machine' }
New-Item -ItemType Directory -Force $Shots | Out-Null
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type @'
using System; using System.Text; using System.Collections.Generic; using System.Runtime.InteropServices;
public static class W {
  delegate bool P(IntPtr h, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] public struct R { public int L, T, Rt, B; }
  [DllImport("user32.dll")] static extern bool EnumWindows(P p, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumChildWindows(IntPtr h, P p, IntPtr l);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out R r);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] static extern void mouse_event(uint f, uint x, uint y, uint d, UIntPtr e);
  static string Text(IntPtr h) { var s = new StringBuilder(300); GetWindowText(h, s, 300); return s.ToString(); }
  public static List<IntPtr> Tops(int[] pids) { var o = new List<IntPtr>(); EnumWindows((h, l) => { R r; uint p; GetWindowThreadProcessId(h, out p); if (IsWindowVisible(h) && Array.IndexOf(pids, (int)p) >= 0 && GetWindowRect(h, out r) && r.Rt - r.L > 200 && r.B - r.T > 100) o.Add(h); return true; }, IntPtr.Zero); return o; }
  public static List<KeyValuePair<IntPtr, string>> Kids(IntPtr w) { var o = new List<KeyValuePair<IntPtr, string>>(); EnumChildWindows(w, (h, l) => { if (IsWindowVisible(h)) o.Add(new KeyValuePair<IntPtr, string>(h, Text(h))); return true; }, IntPtr.Zero); return o; }
  public static void Corner(IntPtr h) { R r; GetWindowRect(h, out r); At(r.Rt - 90, r.B - 34); }
  public static void Click(IntPtr h) { R r; GetWindowRect(h, out r); At((r.L + r.Rt) / 2, (r.T + r.B) / 2); }
  static void At(int x, int y) { SetCursorPos(x, y); System.Threading.Thread.Sleep(200); mouse_event(2, 0, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(60); mouse_event(4, 0, 0, 0, UIntPtr.Zero); }
}
'@
function Shot($name) {
    $b = [Windows.Forms.SystemInformation]::VirtualScreen
    $bmp = New-Object Drawing.Bitmap $b.Width, $b.Height
    $g = [Drawing.Graphics]::FromImage($bmp); $g.CopyFromScreen($b.Location, [Drawing.Point]::Empty, $b.Size)
    $bmp.Save((Join-Path $Shots "$App-$name.png")); $g.Dispose(); $bmp.Dispose()
}
$node = @('Linewatch', 'Cluewick') -contains $App
$twin = $App -eq 'Twinphone'
$local = Join-Path $env:LOCALAPPDATA $App
function Pids { [int[]]@(Get-CimInstance Win32_Process | ? { $_.Name -eq "$App-Setup.exe" -or ($_.Name -eq 'powershell.exe' -and ($_.CommandLine -like "*\app\$App.ps1*" -or $_.CommandLine -like "*\$App*\app\server\window.ps1*" -or $_.CommandLine -like '*Forms.MessageBox*')) } | % { [int]$_.ProcessId }) }
function Button($labels, $seconds) {
    $end = (Get-Date).AddSeconds($seconds)
    while ((Get-Date) -lt $end) {
        foreach ($w in [W]::Tops((Pids))) {
            foreach ($k in [W]::Kids($w)) { if ($labels -contains $k.Value.Replace('&', '')) { return @($w, $k.Key, $k.Value) } }
        }
        Start-Sleep -Milliseconds 400
    }
    foreach ($w in [W]::Tops((Pids))) { Write-Host ('window with: ' + ((([W]::Kids($w)) | % Value | ? { $_ }) -join ' | ')) }
    return $null
}
function Copies { if ($node) { return @(Get-CimInstance Win32_Process -Filter "Name='node.exe'" | ? { $_.CommandLine -like "*\Programs\$App\app\server\main.js*" }) }; @(Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | ? { $_.CommandLine -like "*\Programs\$App\app\$App.ps1*" }) }
$fail = 0
function Check($what, $ok) { Write-Host ("{0} {1}" -f $(if ($ok) { 'ok  ' } else { 'FAIL' }), $what); if (-not $ok) { $script:fail++ } }

$key = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\$App"
$target = Join-Path $env:LOCALAPPDATA "Programs\$App"
$Exe = (Resolve-Path $Exe).Path
$version = (Get-Item $Exe).VersionInfo.FileVersion -replace '\.0$', ''

[void][Diagnostics.Process]::Start((New-Object Diagnostics.ProcessStartInfo $Exe -Property @{ UseShellExecute = $false }))
$b = Button @('Install and start', 'Continue') 25
Start-Sleep $(if ($node) { 8 } else { 1 }); Shot '1-install'
$w = @([W]::Tops((Pids)))
Check 'install screen' ($w.Count -gt 0)
if (-not $w.Count) { throw 'No install screen' }
[void][W]::SetForegroundWindow($w[0])
if ($node) {
    $s = Get-Content "$local\setup\data\session.json" -Raw | ConvertFrom-Json
    $body = '{"mode":"copy","desktopIcon":true,"startMenu":true,"autostart":false,"keepRunning":true}'
    $r = Invoke-RestMethod "http://127.0.0.1:$($s.port)/api/install" -Method Post -Body $body -ContentType 'application/json' -Headers @{ 'X-LW' = '1'; 'X-CW' = '1'; 'X-Token' = $s.token }
    Write-Host "installed to $($r.target), problems: $($r.failed)"
}
elseif ($b) { [W]::Click($b[1]) } else { [W]::Corner($w[0]) }
for ($i = 0; $i -lt 60 -and (@(Copies).Count -eq 0 -or -not (Test-Path $key)); $i++) { Start-Sleep -Milliseconds 400 }
Start-Sleep $(if ($node) { 14 } else { 7 }); Shot '2-installed'
Check 'registered' (Test-Path $key)
if ($fail) { throw 'Not installed' }
Check 'files' (Test-Path $(if ($node) { "$target\app\node\node.exe" } else { "$target\app\$App.ps1" }))
$links = @("$([Environment]::GetFolderPath('Desktop'))\$App.lnk", "$([Environment]::GetFolderPath('Programs'))\$App.lnk")
if ($node -or $twin) { Check 'shortcuts' (@($links | ? { Test-Path $_ }).Count -eq 2) }
if ($node) { for ($i = 0; $i -lt 30 -and (Test-Path "$local\setup"); $i++) { Start-Sleep 1 }; Check 'setup folder removed' (-not (Test-Path "$local\setup")) }
Check 'installed copy running' (@(Copies).Count -gt 0)
Check 'app window' (@([W]::Tops((Pids))).Count -gt 0)

New-Item -ItemType Directory -Force "$target\data" | Out-Null
Set-Content "$target\data\keep.txt" 'keep'
Set-ItemProperty $key DisplayVersion '0.0.1'
Set-Content "$target\app\$App.old" 'x'
$oldIds = @(Copies | % ProcessId)
(Get-Item "$target\$App.cmd").LastWriteTime = '2020-01-01'
[void][Diagnostics.Process]::Start((New-Object Diagnostics.ProcessStartInfo $Exe -Property @{ UseShellExecute = $false }))
$b = Button @('Yes') 20
Shot '3-update'
Check 'update question' ($null -ne $b)
if ($b) { [void][W]::SetForegroundWindow($b[0]); [W]::Click($b[1]) }
for ($i = 0; $i -lt 60 -and -not (@(Copies | ? { $oldIds -notcontains $_.ProcessId }).Count); $i++) { Start-Sleep -Milliseconds 400 }
Start-Sleep 6; Shot '4-updated'
Check 'version registered' ((Get-ItemProperty $key).DisplayVersion -eq $version)
Check 'files replaced' ((Get-Item "$target\$App.cmd").LastWriteTime.Year -gt 2020)
Check 'data kept' (Test-Path "$target\data\keep.txt")
Check 'new copy running' (@(Copies | ? { $oldIds -notcontains $_.ProcessId }).Count -gt 0)
Check 'old copy closed' (@(Copies | ? { $oldIds -contains $_.ProcessId }).Count -eq 0)
if ($node -or $twin) {
    $m = [regex]::Match((Get-ItemProperty $key).UninstallString, '^"([^"]+)" (.*)$'); $f = $m.Groups[1].Value; $a = $m.Groups[2].Value
    [void][Diagnostics.Process]::Start((New-Object Diagnostics.ProcessStartInfo $f, $a -Property @{ UseShellExecute = $true }))
    $b = $null
    $own = @([W]::Tops((Pids)))
    for ($i = 0; $i -lt 50 -and -not $b; $i++) {
        foreach ($w in [W]::Tops((Pids))) {
            if ($own -contains $w) { continue }
            foreach ($k in [W]::Kids($w)) { if (@('Yes', 'Uninstall') -contains $k.Value.Replace('&', '')) { $b = @($w, $k.Key) } }
        }
        Start-Sleep -Milliseconds 400
    }
    Shot '5-uninstall'
    Check 'uninstall question' ($null -ne $b)
    if ($b) { [void][W]::SetForegroundWindow($b[0]); [W]::Click($b[1]) }
    if ($twin) { $b = Button @('OK') 40; Shot '6-removed'; Check 'removed message' ($null -ne $b); if ($b) { [void][W]::SetForegroundWindow($b[0]); [W]::Click($b[1]) } }
    for ($i = 0; $i -lt 60 -and (Test-Path $target); $i++) { Start-Sleep -Milliseconds 700 }
    Check 'folder removed' (-not (Test-Path $target))
    Check 'unregistered' (-not (Test-Path $key))
    Check 'shortcuts removed' (@($links | ? { Test-Path $_ }).Count -eq 0)
    Check 'nothing running' (@(Copies).Count -eq 0)
}
Get-ChildItem "$target\logs" -ErrorAction SilentlyContinue | Get-Content | Select-String 'ERROR|Fatal|Unhandled' | Select-Object -First 5 | % { Write-Host "log: $_" }
$mp = Get-ChildItem "$env:ProgramData\Microsoft\Windows Defender\Platform\*\MpCmdRun.exe", "$env:ProgramFiles\Windows Defender\MpCmdRun.exe" -ErrorAction SilentlyContinue | Select-Object -Last 1
Write-Host 'scanning'
if ($mp) { & $mp.FullName -Scan -ScanType 3 -File $Exe -DisableRemediation | Select-Object -Last 2 | % { Write-Host "defender: $_" } }
if ($fail) { throw "$fail checks failed" }
