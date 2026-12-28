using System;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;
using System.Drawing;
using System.Runtime.InteropServices;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
[assembly:AssemblyTitle("JoeRain 喷装工坊")]
[assembly:AssemblyVersion("1.3.0.0")]
class Wrap {
 static string root=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"WrapStudio");
 static string lib;
 static bool check;
 [DllImport("kernel32",CharSet=CharSet.Unicode)]static extern IntPtr LoadLibrary(string path);
 [DllImport("user32")]static extern bool SetProcessDPIAware();
 static void Fail(string message){
  if(check)File.WriteAllText(Path.Combine(root,"check.txt"),message);else MessageBox.Show(message,"JoeRain 喷装工坊");
  Environment.ExitCode=1;
 }
 [STAThread] static void Main(string[] args){
  check=args.Length==1&&args[0]=="--self-test";
  try{
   SetProcessDPIAware();Application.EnableVisualStyles();Directory.CreateDirectory(root);
   lib=Path.Combine(root,typeof(Wrap).Assembly.ManifestModule.ModuleVersionId.ToString("N"));
   if(!Directory.Exists(lib)){
    string tmp=lib+"-"+Guid.NewGuid().ToString("N");
    using(var zip=new ZipArchive(typeof(Wrap).Assembly.GetManifestResourceStream("payload"),ZipArchiveMode.Read))zip.ExtractToDirectory(tmp);
    try{Directory.Move(tmp,lib);}catch(IOException){if(!Directory.Exists(lib))throw;}
   }
   AppDomain.CurrentDomain.AssemblyResolve+=(o,e)=>{
    string n=new AssemblyName(e.Name).Name;
    if(n!="Microsoft.Web.WebView2.Core"&&n!="Microsoft.Web.WebView2.WinForms")return null;
    return Assembly.LoadFrom(Path.Combine(lib,n+".dll"));
   };
   if(LoadLibrary(Path.Combine(lib,"WebView2Loader.dll"))==IntPtr.Zero)throw new Exception("WebView2 加载失败");
   Open();
  }catch(Exception ex){Fail(ex.ToString());}
 }
 [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.NoInlining)]
 static void Open(){
  var form=new Form{Text="JoeRain 喷装工坊",Width=1400,Height=930,MinimumSize=new Size(800,590),StartPosition=FormStartPosition.CenterScreen,Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath),BackColor=Color.FromArgb(17,19,24)};
  if(check){form.Opacity=0;form.ShowInTaskbar=false;}
  var browser=new WebView2{Dock=DockStyle.Fill};
  form.Controls.Add(browser);
  var timer=new Timer{Interval=60000};
  timer.Tick+=(o,e)=>{timer.Stop();Fail("Timeout");form.Close();};
  if(check)timer.Start();
  form.Shown+=async (o,e)=>{
   try{
    var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(root,"UserData"));
    await browser.EnsureCoreWebView2Async(env);
    var core=browser.CoreWebView2;
    core.SetVirtualHostNameToFolderMapping("wrap.example",Path.Combine(lib,"assets"),CoreWebView2HostResourceAccessKind.DenyCors);
    core.Settings.IsStatusBarEnabled=false;
    core.NewWindowRequested+=(sender,eventArgs)=>{eventArgs.Handled=true; if(eventArgs.Uri.StartsWith("https://"))System.Diagnostics.Process.Start(eventArgs.Uri);};
    core.NavigationStarting+=(sender,eventArgs)=>{if(!eventArgs.Uri.StartsWith("https://wrap.example/")&&!eventArgs.Uri.StartsWith("blob:https://wrap.example/"))eventArgs.Cancel=true;};
    core.DownloadStarting+=(sender,d)=>{
     using(var box=new SaveFileDialog{FileName=Path.GetFileName(d.ResultFilePath),OverwritePrompt=true}){
      d.Handled=true;
      if(box.ShowDialog(form)==DialogResult.OK)d.ResultFilePath=box.FileName;else d.Cancel=true;
     }
    };
    if(check)core.NavigationCompleted+=async (sender,n)=>{
     try{
      string res=await core.ExecuteScriptAsync("(()=>{document.getElementById('paint9').click();selectCar('LiL9');return document.querySelectorAll('#vehicle option').length===19 && typeof THREE==='object' && data.length===4 && document.getElementById('cv').getContext('2d').getImageData(1200,680,1,1).data[3]>0 && typeof lettering==='function' && svg(true).includes('5218mm') && typeof cut==='function'})()");
      if(res=="true")File.WriteAllText(Path.Combine(root,"check.txt"),"PASS");else Fail("Page test "+res);
     }catch(Exception ex){Fail(ex.ToString());}
     form.Close();
    };
    core.Navigate("https://wrap.example/index.html");
   }catch(Exception ex){Fail(ex.ToString());form.Close();}
  };
  form.FormClosing+=(o,e)=>{if(!check&&MessageBox.Show("关闭后未保存的设计会丢失。确认退出？","JoeRain 喷装工坊",MessageBoxButtons.YesNo)!=DialogResult.Yes)e.Cancel=true;};
  Application.Run(form);
 }
}
