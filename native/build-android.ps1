$ErrorActionPreference='Stop'
$jdk='tools/jdk-17.0.2/bin'
$bt='tools/android-15'
$api='tools/android-35/android.jar'
$apk='../自用安装包/JoeRain-Wrap-Studio-1.1.apk'
function CheckBuild {if($LASTEXITCODE -ne 0){throw "Android build failed $LASTEXITCODE"}}
& "$jdk/javac.exe" --release 8 -encoding UTF-8 -classpath $api -d classes Studio.java
CheckBuild
& "$jdk/jar.exe" cf app.jar -C classes .
CheckBuild
& "$jdk/java.exe" -cp "$bt/lib/d8.jar" com.android.tools.r8.D8 --min-api 26 --lib $api --output dex app.jar
CheckBuild
& "$bt/aapt2.exe" compile --dir res -o resources.zip
CheckBuild
& "$bt/aapt2.exe" link -o base.apk -I $api --manifest AndroidManifest.xml -A assets resources.zip
CheckBuild
& "$jdk/jar.exe" uf base.apk -C dex classes.dex
CheckBuild
& "$bt/zipalign.exe" -f 4 base.apk aligned.apk
CheckBuild
if(!(Test-Path personal.p12)){
 $password=[guid]::NewGuid().ToString('N')
 $password | ConvertTo-SecureString -AsPlainText -Force | ConvertFrom-SecureString | Set-Content key.dpapi
 $env:WRAP_KEY=$password
 & "$jdk/keytool.exe" -genkeypair -keystore personal.p12 -alias studio -keyalg RSA -keysize 3072 -validity 10000 -storepass:env WRAP_KEY -dname "CN=Wrap Studio Personal"
 CheckBuild
}
$env:WRAP_KEY=[Net.NetworkCredential]::new('',((Get-Content key.dpapi) | ConvertTo-SecureString)).Password
try{
 & "$jdk/java.exe" -jar "$bt/lib/apksigner.jar" sign --ks personal.p12 --ks-pass env:WRAP_KEY --v4-signing-enabled false --out $apk aligned.apk
 CheckBuild
}finally{Remove-Item Env:WRAP_KEY}
& "$jdk/java.exe" -jar "$bt/lib/apksigner.jar" verify --verbose $apk
CheckBuild
& "$bt/zipalign.exe" -c 4 $apk
CheckBuild
& "$bt/aapt2.exe" dump badging $apk | Select-Object -First 10
