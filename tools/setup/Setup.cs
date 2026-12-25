using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle(Info.App + " Setup")]
[assembly: AssemblyProduct(Info.App)]
[assembly: AssemblyCompany("NovaFox")]
[assembly: AssemblyCopyright("NovaFox")]
[assembly: AssemblyVersion(Info.Version + ".0")]
[assembly: AssemblyFileVersion(Info.Version + ".0")]

public static class Setup
{
    static readonly string Home = Environment.GetEnvironmentVariable(Info.App.ToUpperInvariant() + "_HOME");
    static bool Test { get { return !string.IsNullOrEmpty(Home); } }
    static string LocalDir { get { return Test ? Path.Combine(Home, "setup-local") : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), Info.App); } }
    static string KeyPath { get { return @"Software\Microsoft\Windows\CurrentVersion\Uninstall\" + Info.App + (Test ? "-Test" : ""); } }
    static readonly bool French = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "fr";

    static string T(string en, string fr) { return French ? fr : en; }
    static bool Node { get { return Info.Kind == "node"; } }
    static bool Place { get { return Info.Kind == "place"; } }
    static string Script(string root) { return Path.Combine(root, Node ? @"app\server\main.js" : @"app\" + Info.App + ".ps1"); }
    static string PlaceDir { get { return Test ? Path.Combine(LocalDir, "Programs", Info.App) : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", Info.App); } }
    static string Self(string root) { return Path.Combine(root, Info.App + "-Setup.exe"); }

    [STAThread]
    public static int Main(string[] args)
    {
        Application.EnableVisualStyles();
        try { return Run(args); }
        catch (Exception ex)
        {
            MessageBox.Show(T(Info.App + " could not be set up.", Info.App + " n’a pas pu être installé.") + "\n\n" + ex.Message, Info.App, MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }

    static int Run(string[] args)
    {
        string dir = Path.Combine(LocalDir, "setup");
        if (Place && args.Length == 1 && args[0] == "--uninstall") return Uninstall();
        if (args.Length > 0)
        {
            Extract(dir);
            return Start(dir, Join(args), true);
        }
        string installed = InstalledFolder();
        if (installed != null) return Update(installed);
        if (UsedElsewhere())
        {
            MessageBox.Show(T(Info.App + " already runs from another folder on this PC. Open it from there, or delete its shortcuts first to install it here.", Info.App + " est déjà utilisé depuis un autre dossier de ce PC. Ouvrez-le depuis ce dossier, ou supprimez d’abord ses raccourcis pour l’installer ici."), Info.App, MessageBoxButtons.OK, MessageBoxIcon.Information);
            return 0;
        }
        if (Place)
        {
            if (Running(PlaceDir)) Quit(PlaceDir);
            Extract(PlaceDir);
            Register(PlaceDir);
            return Start(PlaceDir, "--welcome", false);
        }
        if (Running(dir)) Quit(dir);
        Extract(dir);
        if (Node) return InstallNode(dir);
        foreach (string f in new[] { "install.ini", "install.json" })
        {
            string p = Path.Combine(LocalDir, f);
            if (File.Exists(p)) File.Delete(p);
        }
        return Start(dir, "", false);
    }

    static bool UsedElsewhere()
    {
        if (Test || !Info.ShortcutsSkipSetup) return false;
        return File.Exists(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), Info.App + ".lnk"))
            || File.Exists(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), Info.App + ".lnk"));
    }

    static int Update(string folder)
    {
        Version mine = new Version(Info.Version), theirs = InstalledVersion();
        if (theirs != null && theirs > mine)
        {
            MessageBox.Show(T("A newer version of " + Info.App + " is already installed (" + theirs + ").", "Une version plus récente de " + Info.App + " est déjà installée (" + theirs + ")."), Info.App, MessageBoxButtons.OK, MessageBoxIcon.Information);
            return Start(folder, "", false);
        }
        string ask = theirs != null && theirs == mine
            ? T(Info.App + " " + mine + " is already installed. Install it again?", Info.App + " " + mine + " est déjà installé. Le réinstaller ?")
            : T("Update " + Info.App + " to version " + mine + "?", "Mettre à jour " + Info.App + " vers la version " + mine + " ?");
        ask += "\n\n" + T("Your settings are kept.", "Vos réglages sont conservés.");
        if (MessageBox.Show(ask, Info.App, MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes) return 0;
        if (Running(folder)) Quit(folder);
        Extract(folder);
        if (Place) Register(folder);
        using (RegistryKey k = Registry.CurrentUser.OpenSubKey(KeyPath, true)) if (k != null) k.SetValue("DisplayVersion", Info.Version);
        return Start(folder, "", false);
    }

    static string InstalledFolder()
    {
        using (RegistryKey k = Registry.CurrentUser.OpenSubKey(KeyPath))
        {
            string loc = k == null ? null : k.GetValue("InstallLocation") as string;
            return !string.IsNullOrEmpty(loc) && File.Exists(Script(loc)) ? loc : null;
        }
    }

    static Version InstalledVersion()
    {
        using (RegistryKey k = Registry.CurrentUser.OpenSubKey(KeyPath))
        {
            Version v;
            return k != null && Version.TryParse(k.GetValue("DisplayVersion") as string, out v) ? v : null;
        }
    }

    static int InstallNode(string dir)
    {
        string settings = Path.Combine(dir, @"data\settings.json");
        if (File.Exists(settings)) File.WriteAllText(settings, Regex.Replace(File.ReadAllText(settings), "(\"installed\"\\s*:\\s*)true", "$1false"));
        int code = Start(dir, "", false);
        for (int i = 0; i < 900 && InstalledFolder() == null; i++) Thread.Sleep(1000);
        string installed = InstalledFolder();
        if (installed == null || Path.GetFullPath(installed).StartsWith(Path.GetFullPath(dir), StringComparison.OrdinalIgnoreCase)) return code;
        for (int i = 0; i < 60 && Running(dir); i++) Thread.Sleep(500);
        if (Running(dir)) return code;
        for (int i = 0; i < 20 && Directory.Exists(dir); i++)
        {
            Thread.Sleep(1000);
            try { Directory.Delete(dir, true); } catch { }
        }
        return code;
    }

    static void Register(string folder)
    {
        string self = Application.ExecutablePath, copy = Self(folder);
        if (!string.Equals(self, copy, StringComparison.OrdinalIgnoreCase)) File.Copy(self, copy, true);
        using (RegistryKey k = Registry.CurrentUser.CreateSubKey(KeyPath))
        {
            k.SetValue("DisplayName", Info.App);
            k.SetValue("DisplayVersion", Info.Version);
            k.SetValue("Publisher", "NovaFox");
            k.SetValue("DisplayIcon", copy);
            k.SetValue("InstallLocation", folder);
            k.SetValue("UninstallString", "\"" + copy + "\" --uninstall");
            k.SetValue("NoModify", 1);
            k.SetValue("NoRepair", 1);
        }
    }

    static int Uninstall()
    {
        string folder = PlaceDir;
        string ask = T("Uninstall " + Info.App + "?", "Désinstaller " + Info.App + " ?") + "\n\n" + T("This removes it from this PC, with its settings and the phones you created in it.", "Cela le retire de ce PC, avec ses réglages et les téléphones que vous y avez créés.");
        if (MessageBox.Show(ask, Info.App, MessageBoxButtons.YesNo, MessageBoxIcon.Question, MessageBoxDefaultButton.Button2) != DialogResult.Yes) return 0;
        if (Running(folder)) Quit(folder);
        foreach (Process p in Process.GetProcesses())
        {
            try
            {
                if (p.Id != Process.GetCurrentProcess().Id && p.MainModule.FileName.StartsWith(folder + "\\", StringComparison.OrdinalIgnoreCase)) { p.Kill(); p.WaitForExit(5000); }
            }
            catch { }
        }
        if (!Test)
        {
            RemoveShortcut(Environment.SpecialFolder.DesktopDirectory, folder);
            RemoveShortcut(Environment.SpecialFolder.Programs, folder);
            using (RegistryKey k = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run", true))
            {
                string v = k == null ? null : k.GetValue(Info.App) as string;
                if (v != null && v.IndexOf(folder + "\\", StringComparison.OrdinalIgnoreCase) >= 0) k.DeleteValue(Info.App, false);
            }
        }
        Registry.CurrentUser.DeleteSubKeyTree(KeyPath, false);
        string f = folder.Replace("'", "''");
        string script = "Wait-Process -Id " + Process.GetCurrentProcess().Id + " -Timeout 60 -ErrorAction SilentlyContinue; for ($i = 0; $i -lt 15 -and (Test-Path -LiteralPath '" + f + "'); $i++) { Remove-Item -LiteralPath '" + f + "' -Recurse -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 700 }";
        ProcessStartInfo si = new ProcessStartInfo(PowerShell);
        si.Arguments = "-NoProfile -NonInteractive -WindowStyle Hidden -EncodedCommand " + Convert.ToBase64String(Encoding.Unicode.GetBytes(script));
        si.WorkingDirectory = Path.GetTempPath();
        si.UseShellExecute = false;
        si.CreateNoWindow = true;
        Process.Start(si).Dispose();
        return 0;
    }

    static void RemoveShortcut(Environment.SpecialFolder where, string folder)
    {
        string lnk = Path.Combine(Environment.GetFolderPath(where), Info.App + ".lnk");
        if (!File.Exists(lnk)) return;
        byte[] b = File.ReadAllBytes(lnk);
        string all = Encoding.Unicode.GetString(b) + "\n" + Encoding.Unicode.GetString(b, 1, b.Length - 1);
        if (all.IndexOf(folder + "\\", StringComparison.OrdinalIgnoreCase) >= 0) File.Delete(lnk);
    }

    static string Session(string root, string field)
    {
        try { return Regex.Match(File.ReadAllText(Path.Combine(root, @"data\session.json")), "\"" + field + "\"\\s*:\\s*\"?([^\",}\\s]+)").Groups[1].Value; }
        catch (IOException) { return ""; }
    }

    static bool Running(string root)
    {
        if (Node)
        {
            int pid;
            if (!int.TryParse(Session(root, "pid"), out pid)) return false;
            try { using (Process p = Process.GetProcessById(pid)) return p.ProcessName.Equals("node", StringComparison.OrdinalIgnoreCase); }
            catch (ArgumentException) { return false; }
        }
        try { using (Mutex.OpenExisting(Info.Mutex)) return true; }
        catch (WaitHandleCannotBeOpenedException) { return false; }
        catch { return true; }
    }

    static void Quit(string root)
    {
        if (Node)
        {
            try
            {
                HttpWebRequest r = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + Session(root, "port") + "/api/quit");
                r.Method = "POST";
                r.ContentLength = 0;
                r.Proxy = null;
                r.Timeout = 4000;
                r.Headers["X-LW"] = "1";
                r.Headers["X-Token"] = Session(root, "token");
                r.GetResponse().Close();
            }
            catch (WebException) { }
        }
        else try { using (EventWaitHandle e = EventWaitHandle.OpenExisting(Info.Mutex + "-exit")) e.Set(); }
        catch { if (File.Exists(Script(root))) Start(root, "--exit", true); }
        for (int i = 0; i < (Place ? 400 : 80) && Running(root); i++) Thread.Sleep(150);
        if (Running(root)) throw new Exception(T("Close " + Info.App + ", then start the setup again.", "Fermez " + Info.App + ", puis relancez l’installation."));
    }

    static void Extract(string root)
    {
        using (Stream s = typeof(Setup).Assembly.GetManifestResourceStream("payload.zip"))
        using (ZipArchive zip = new ZipArchive(s, ZipArchiveMode.Read))
        {
            foreach (ZipArchiveEntry e in zip.Entries)
            {
                string name = e.FullName.Replace('/', '\\');
                if (name.EndsWith("\\")) continue;
                string to = Path.Combine(root, name);
                Directory.CreateDirectory(Path.GetDirectoryName(to));
                for (int i = 0; ; i++)
                {
                    try
                    {
                        using (Stream from = e.Open())
                        using (FileStream f = new FileStream(to, FileMode.Create, FileAccess.Write)) from.CopyTo(f);
                        break;
                    }
                    catch (IOException) { if (i > 20) throw; }
                    catch (UnauthorizedAccessException) { if (i > 20) throw; }
                    Thread.Sleep(500);
                }
            }
        }
    }

    static string Join(string[] args)
    {
        List<string> a = new List<string>();
        foreach (string s in args) a.Add(s.IndexOf(' ') < 0 ? s : "\"" + s + "\"");
        return string.Join(" ", a.ToArray());
    }

    static string PowerShell { get { return Path.Combine(Environment.SystemDirectory, @"WindowsPowerShell\v1.0\powershell.exe"); } }

    static int Start(string root, string args, bool wait)
    {
        ProcessStartInfo si = new ProcessStartInfo(Node ? Path.Combine(Environment.SystemDirectory, "conhost.exe") : PowerShell);
        si.Arguments = Node ? "--headless \"" + Path.Combine(root, @"app\node\node.exe") + "\" \"" + Script(root) + "\" " + args : "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File \"" + Script(root) + "\" " + args;
        si.WorkingDirectory = root;
        si.UseShellExecute = false;
        si.CreateNoWindow = true;
        using (Process p = Process.Start(si))
        {
            if (wait) { p.WaitForExit(); return p.ExitCode; }
            if (p.WaitForExit(4000) && p.ExitCode != 0)
                throw new Exception(T("Windows stopped " + Info.App + " from starting (code " + p.ExitCode + ").", "Windows a empêché " + Info.App + " de démarrer (code " + p.ExitCode + ")."));
            return 0;
        }
    }
}
