package studio.wrap.personal;
import android.app.*;
import android.content.*;
import android.os.*;
import android.net.Uri;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.util.*;
public class Studio extends Activity {
 WebView page;
 ValueCallback<Uri[]> chooser;
 final String origin="https://wrap.example/";
 Bridge bridge=new Bridge();
 void toast(String message){runOnUiThread(()->Toast.makeText(this,message,Toast.LENGTH_LONG).show());}
 protected void onCreate(Bundle b){
  super.onCreate(b);
  FrameLayout root=new FrameLayout(this);
  page=new WebView(this);root.addView(page);setContentView(root);
  if(Build.VERSION.SDK_INT>=35)root.setOnApplyWindowInsetsListener((v,i)->{
   android.graphics.Insets k=i.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
   v.setPadding(k.left,k.top,k.right,k.bottom);return i;});
  WebSettings w=page.getSettings();w.setJavaScriptEnabled(true);w.setAllowFileAccess(false);w.setAllowContentAccess(false);
  page.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest req){return true;}
   public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){
    Uri uri=req.getUrl();
    String p=uri.getPath();
    if(uri.toString().startsWith(origin)&&p!=null&&!p.contains("..")&&p.length()>1)try{
     String mime=p.endsWith(".js")?"application/javascript":p.endsWith(".css")?"text/css":p.endsWith(".html")?"text/html":p.endsWith(".jpg")?"image/jpeg":p.endsWith(".png")?"image/png":p.endsWith(".svg")?"image/svg+xml":"text/plain";
     return new WebResourceResponse(mime,mime.startsWith("image/")?null:"UTF-8",getAssets().open(p.substring(1)));
    }catch(IOException e){}
    return new WebResourceResponse("text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
   }
  });
  page.setWebChromeClient(new WebChromeClient(){
   public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> c,FileChooserParams params){
    if(chooser!=null)chooser.onReceiveValue(null);
    chooser=c;
    Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE);
    i.setType(Arrays.asList(params.getAcceptTypes()).contains("image/*")?"image/*":"*/*");
    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,params.getMode()==FileChooserParams.MODE_OPEN_MULTIPLE);
    try{startActivityForResult(i,5);}catch(Exception e){chooser=null;c.onReceiveValue(null);toast("无法打开文件选择器");}
    return true;
   }
  });
  page.addJavascriptInterface(bridge,"WrapFiles");page.loadUrl(origin+"index.html");
 }
 public class Bridge {
  File tmp;OutputStream out;String name;long left;
  @JavascriptInterface public synchronized boolean begin(String n,long length){
   if(tmp!=null||length<1||length>500000000||!n.matches("[^/\\\\]+[.](json|svg|png)"))return false;
   try{tmp=File.createTempFile("wrap",".part",getCacheDir());out=new FileOutputStream(tmp);left=length;name=n;return true;}
   catch(Exception e){cancel();return false;}
  }
  @JavascriptInterface public synchronized boolean append(String data){
   try{byte[] bytes=Base64.decode(data,Base64.DEFAULT);if(bytes.length>left)return false;out.write(bytes);left-=bytes.length;return true;}catch(Exception e){return false;}
  }
  @JavascriptInterface public synchronized void cancel(){
   if(out!=null)try{out.close();}catch(Exception ignored){}
   if(tmp!=null)tmp.delete();tmp=null;out=null;
  }
  @JavascriptInterface public synchronized void finish(){
   try{
    if(left!=0)throw new IOException();
    out.close();out=null;
    String mime=name.endsWith(".json")?"application/json":name.endsWith(".svg")?"image/svg+xml":"image/png";
    Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(mime).putExtra(Intent.EXTRA_TITLE,name);
    runOnUiThread(()->{try{startActivityForResult(i,6);}catch(Exception e){cancel();toast("无法打开保存窗口");}});
   }catch(Exception e){cancel();toast("导出不完整");}
  }
  synchronized void save(Uri uri){
   try(InputStream in=new FileInputStream(tmp);OutputStream dst=getContentResolver().openOutputStream(uri,"wt")){
    byte[] buf=new byte[65536];int count;while((count=in.read(buf))!=-1)dst.write(buf,0,count);dst.flush();toast("文件已保存");
   }catch(Exception e){toast("写入失败，请更换保存位置");}finally{cancel();}
  }
 }
 protected void onActivityResult(int req,int result,Intent data){
  super.onActivityResult(req,result,data);
  Uri u=result==RESULT_OK&&data!=null?data.getData():null;
  if(req==5&&chooser!=null){
   List<Uri> files=new ArrayList<>();
   if(u!=null)files.add(u);
   else if(result==RESULT_OK&&data!=null&&data.getClipData()!=null){ClipData list=data.getClipData();for(int i=0;i<list.getItemCount();i++)files.add(list.getItemAt(i).getUri());}
   chooser.onReceiveValue(files.isEmpty()?null:files.toArray(new Uri[0]));chooser=null;
  }
  if(req==6){if(u==null)bridge.cancel();else new Thread(()->bridge.save(u)).start();}
 }
 public void onBackPressed(){new AlertDialog.Builder(this).setMessage("未保存的设计会丢失，确认退出？").setNegativeButton("取消",null).setPositiveButton("退出",(d,i)->finish()).show();}
 protected void onDestroy(){bridge.cancel();page.destroy();super.onDestroy();}
}
