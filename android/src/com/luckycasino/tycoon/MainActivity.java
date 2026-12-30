package com.luckycasino.tycoon;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;

public class MainActivity extends Activity {
  // Ko je GitHub repozitorij pripravljen, tu vpisemo URL do index.html (prazno = samo vgrajena igra).
  static final String UPDATE_BASE = "https://raw.githubusercontent.com/lutalica773/lucky-casino-tycoon/main/game/";
  static final String[] PARTS = {"p1.html", "p2.js", "p3.js", "p4.html"};
  static final String UPDATE_URL = UPDATE_BASE;
  static final String BASE = "https://lucky-casino.local/";
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this);
    web.setBackgroundColor(0xFF0B1020);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new Ext(this));
    setContentView(web);
    hideBars();
    web.loadDataWithBaseURL(BASE, readGame(), "text/html", "utf-8", null);
    checkUpdate();
  }

  static class Ext extends WebViewClient {
    final Activity a;
    Ext(Activity a) { this.a = a; }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      String u = r.getUrl().toString();
      if (u.startsWith(BASE) || u.startsWith("about:") || u.startsWith("data:")) return false;
      try { a.startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(u))); } catch (Exception e) {}
      return true;
    }
  }

  String readGame() {
    try {
      File f = new File(getFilesDir(), "index.html");
      InputStream in = f.exists() ? new FileInputStream(f) : getAssets().open("index.html");
      return readAll(in);
    } catch (Exception e) { return "<h1>Napaka: " + e + "</h1>"; }
  }

  static String readAll(InputStream in) throws IOException {
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    byte[] buf = new byte[16384]; int n;
    while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
    in.close();
    return o.toString("UTF-8");
  }

  void checkUpdate() {
    if (UPDATE_URL.length() == 0) return;
    new Updater(this).start();
  }

  void toast(String t) { runOnUiThread(new Toaster(this, t)); }

  static class Toaster implements Runnable {
    final Activity a; final String t;
    Toaster(Activity a, String t) { this.a = a; this.t = t; }
    public void run() { Toast.makeText(a, t, Toast.LENGTH_LONG).show(); }
  }

  static class Updater extends Thread {
    final MainActivity a;
    Updater(MainActivity a) { this.a = a; }
    public void run() {
      try {
        StringBuilder sb = new StringBuilder();
        for (String part : PARTS) {
          HttpURLConnection c = (HttpURLConnection) new URL(UPDATE_BASE + part + "?t=" + System.currentTimeMillis()).openConnection();
          c.setConnectTimeout(8000); c.setReadTimeout(15000);
          c.setRequestProperty("Cache-Control", "no-cache");
          if (c.getResponseCode() != 200) return;
          sb.append(readAll(c.getInputStream()));
        }
        String html = sb.toString();
        if (html.length() < 5000 || !html.contains("<canvas") || !html.contains("</html>")) return;
        File f = new File(a.getFilesDir(), "index.html");
        String old = f.exists() ? readAll(new FileInputStream(f)) : "";
        if (html.equals(old)) return;
        File tmp = new File(a.getFilesDir(), "index.tmp");
        FileOutputStream o = new FileOutputStream(tmp); o.write(html.getBytes("UTF-8")); o.close();
        tmp.renameTo(f);
        a.toast("Posodobitev prenesena - velja ob naslednjem zagonu");
      } catch (Exception ignored) {}
    }
  }

  void hideBars() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean h) { super.onWindowFocusChanged(h); if (h) hideBars(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); web.evaluateJavascript("try{window.dispatchEvent(new Event('pagehide'))}catch(e){}", null); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override public void onBackPressed() { moveTaskToBack(true); }
}
