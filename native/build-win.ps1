Add-Type -AssemblyName System.IO.Compression
$ErrorActionPreference="Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem
$z=[IO.Compression.ZipArchive]::new([IO.File]::Create((Join-Path $PWD "payload.zip")),[IO.Compression.ZipArchiveMode]::Create)
try{
foreach($item in Get-ChildItem assets,win -Recurse -File){
 $entry=$item.FullName.Substring($PWD.Path.Length+1).Replace('\','/').Replace('win/','')
 [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z,$item.FullName,$entry,[IO.Compression.CompressionLevel]::Optimal) | Out-Null
}
}finally{$z.Dispose()}
& C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /platform:x64 /optimize+ /win32icon:app.ico /resource:payload.zip,payload /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll /r:win/Microsoft.Web.WebView2.WinForms.dll /r:win/Microsoft.Web.WebView2.Core.dll /out:JoeRain-Wrap-Studio-1.3.exe Wrap.cs
if($LASTEXITCODE -ne 0){throw 'build failed'}


Copy-Item -LiteralPath JoeRain-Wrap-Studio-1.3.exe -Destination '../自用安装包/JoeRain-Wrap-Studio-1.3.exe' -Force
