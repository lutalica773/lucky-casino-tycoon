package com.luckycasino.tycoon;

import android.app.Activity;
import android.content.SharedPreferences;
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
  static final String GAME_AT = "https://raw.githubusercontent.com/lutalica773/lucky-casino-tycoon/";
  static final String COMMIT_URL = "https://api.github.com/repos/lutalica773/lucky-casino-tycoon/commits/main";
  static final long CHECK_EVERY = 2 * 60 * 1000L;
  static final String[] PARTS = {"p1.html", "p2.js", "p3.js", "p4.html"};
  static final String UPDATE_URL = UPDATE_BASE;
  static final String BASE = "https://lucky-casino.local/";
  WebView web;
  volatile boolean pending, checking, install;
  long lastCheck;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this);
    web.setBackgroundColor(0xFF150A2E);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setTextZoom(Math.min(s.getTextZoom(), 130)); // zelo velika pisava telefona bi podrla okna
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new Ext(this));
    web.addJavascriptInterface(new Bridge(this), "App");
    setContentView(web);
    hideBars();
    dropOldDownload();
    loadGame();
    checkUpdate();
  }

  void loadGame() {
    pending = install = false;
    web.loadDataWithBaseURL(BASE, readGame(), "text/html", "utf-8", null);
  }

  // Po namestitvi novega APK-ja velja vgrajena igra, ne stara prenesena.
  void dropOldDownload() {
    try {
      int code = getPackageManager().getPackageInfo(getPackageName(), 0).versionCode;
      SharedPreferences p = getSharedPreferences("app", MODE_PRIVATE);
      if (p.getInt("apk", 0) == code) return;
      new File(getFilesDir(), "index.html").delete();
      p.edit().putInt("apk", code).remove("sha").apply();
    } catch (Exception ignored) {}
  }

  static class Ext extends WebViewClient {
    final MainActivity a;
    Ext(MainActivity a) { this.a = a; }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      String u = r.getUrl().toString();
      if (u.startsWith(BASE + "reload")) { a.loadGame(); return true; }
      if (u.startsWith(BASE) || u.startsWith("about:") || u.startsWith("data:")) return false;
      try { a.startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(u))); } catch (Exception e) {}
      return true;
    }
  }

  // Most za igro: vklop in izklop obvestil.
  static class Bridge {
    final MainActivity a;
    Bridge(MainActivity a) { this.a = a; }
    @JavascriptInterface public boolean notifyOn() { return Reminder.enabled(a); }
    @JavascriptInterface public void setNotify(boolean on) {
      a.getSharedPreferences("app", MODE_PRIVATE).edit().putBoolean("notify", on).apply();
      if (on) a.runOnUiThread(new AskPermission(a));
    }
    // "on", "off" ali "blocked" (vklopljena v igri, telefon pa jih ne dovoli)
    @JavascriptInterface public String notifyState() { return !Reminder.wanted(a) ? "off" : Reminder.allowed(a) ? "on" : "blocked"; }
    // poslje pravo obvestilo takoj, da se vidi, ali jih telefon prikaze
    @JavascriptInterface public boolean testNotify() { return Reminder.show(a, 0); }
    // igralec je potrdil posodobitev: prenesi jo in takoj zazeni
    @JavascriptInterface public void update() { a.runOnUiThread(new StartUpdate(a)); }
    @JavascriptInterface public void notifySettings() { a.runOnUiThread(new OpenSettings(a)); }
  }

  static class AskPermission implements Runnable {
    final MainActivity a;
    AskPermission(MainActivity a) { this.a = a; }
    public void run() {
      if (Reminder.allowed(a)) return;
      if (android.os.Build.VERSION.SDK_INT >= 33) a.requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1);
      else new OpenSettings(a).run();
    }
  }

  static class OpenSettings implements Runnable {
    final MainActivity a;
    OpenSettings(MainActivity a) { this.a = a; }
    public void run() {
      a.toast("Allow notifications for this app");
      try {
        android.content.Intent i = android.os.Build.VERSION.SDK_INT >= 26
          ? new android.content.Intent("android.settings.APP_NOTIFICATION_SETTINGS").putExtra("android.provider.extra.APP_PACKAGE", a.getPackageName())
          : new android.content.Intent("android.settings.APPLICATION_DETAILS_SETTINGS", android.net.Uri.parse("package:" + a.getPackageName()));
        a.startActivity(i);
      } catch (Exception ignored) {}
    }
  }

  @Override public void onRequestPermissionsResult(int code, String[] names, int[] res) {
    if (code == 1 && !Reminder.allowed(this)) new OpenSettings(this).run();
  }

  String readGame() { return readGame(this); }

  static String readGame(android.content.Context c) {
    try {
      File f = new File(c.getFilesDir(), "index.html");
      InputStream in = f.exists() ? new FileInputStream(f) : c.getAssets().open("index.html");
      return readAll(in);
    } catch (Exception e) { return "<h1>Error: " + e + "</h1>"; }
  }

  static String readAll(InputStream in) throws IOException {
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    byte[] buf = new byte[16384]; int n;
    while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
    in.close();
    return o.toString("UTF-8");
  }

  void checkUpdate() {
    if (UPDATE_URL.length() == 0 || checking || pending) return;
    checking = true;
    lastCheck = System.currentTimeMillis();
    new Updater(this).start();
  }

  static class StartUpdate implements Runnable {
    final MainActivity a;
    StartUpdate(MainActivity a) { this.a = a; }
    public void run() {
      a.install = true;
      if (a.pending) new Restart(a).run(); else a.checkUpdate(); // ce prenos ze tece, ga pocaka
    }
  }

  // Igra najprej shrani napredek, nato se zazene nova razlicica.
  static class Restart implements Runnable, ValueCallback<String> {
    final MainActivity a;
    Restart(MainActivity a) { this.a = a; }
    public void run() { a.web.evaluateJavascript("try{window.dispatchEvent(new Event('pagehide'))}catch(e){}", this); }
    @Override public void onReceiveValue(String v) { if (a.pending) a.loadGame(); }
  }

  static class Failed implements Runnable {
    final MainActivity a;
    Failed(MainActivity a) { this.a = a; }
    public void run() { a.install = false; a.web.evaluateJavascript("window.__updateFail&&window.__updateFail()", null); }
  }

  void toast(String t) { runOnUiThread(new Toaster(this, t)); }

  static class Toaster implements Runnable {
    final Activity a; final String t;
    Toaster(Activity a, String t) { this.a = a; this.t = t; }
    public void run() { Toast.makeText(a, t, Toast.LENGTH_LONG).show(); }
  }

  // Pove igri, da je nova različica pripravljena; stara igra tega klica nima, zato takrat le obvestilo.
  static class Ready implements Runnable, ValueCallback<String> {
    final MainActivity a;
    Ready(MainActivity a) { this.a = a; }
    public void run() {
      a.pending = true;
      if (a.install) { new Restart(a).run(); return; }
      a.web.evaluateJavascript("(function(){if(!window.__update)return false;window.__update();return true;})()", this);
    }
    @Override public void onReceiveValue(String v) {
      if (!"true".equals(v)) a.toast("Update ready - it starts the next time you open the app");
    }
  }

  static class Back implements ValueCallback<String> {
    final MainActivity a;
    Back(MainActivity a) { this.a = a; }
    @Override public void onReceiveValue(String v) { if (!"true".equals(v)) a.moveTaskToBack(true); }
  }

  static class Updater extends Thread {
    final MainActivity a;
    boolean ready;
    Updater(MainActivity a) { this.a = a; }

    static String get(String url, String accept) throws IOException {
      HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
      c.setConnectTimeout(8000); c.setReadTimeout(15000);
      c.setRequestProperty("Cache-Control", "no-cache");
      if (accept != null) c.setRequestProperty("Accept", accept);
      try {
        if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
        return readAll(c.getInputStream());
      } finally { c.disconnect(); }
    }

    public void run() {
      try { update(); } catch (Exception ignored) {} finally { a.checking = false; }
      if (!ready && a.install) a.runOnUiThread(new Failed(a));
    }

    void update() throws Exception {
      SharedPreferences p = a.getSharedPreferences("app", MODE_PRIVATE);
      // Vsi deli iz istega commita, da se stari in novi ne pomesajo.
      String sha = "";
      try { sha = get(COMMIT_URL, "application/vnd.github.sha").trim(); } catch (IOException ignored) {}
      boolean known = sha.matches("[0-9a-f]{40}");
      if (known && sha.equals(p.getString("sha", ""))) return;
      StringBuilder sb = new StringBuilder();
      for (String part : PARTS)
        sb.append(get(known ? GAME_AT + sha + "/game/" + part : UPDATE_BASE + part + "?t=" + System.currentTimeMillis(), null));
      String html = sb.toString();
      if (html.length() < 5000 || !html.contains("<canvas") || !html.contains("</html>")) return;
      if (!html.equals(a.readGame())) {
        File tmp = new File(a.getFilesDir(), "index.tmp");
        FileOutputStream o = new FileOutputStream(tmp);
        try { o.write(html.getBytes("UTF-8")); } finally { o.close(); }
        if (!tmp.renameTo(new File(a.getFilesDir(), "index.html"))) return;
        ready = true;
        a.runOnUiThread(new Ready(a));
      }
      if (known) p.edit().putString("sha", sha).apply();
    }
  }

  void hideBars() {
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean h) { super.onWindowFocusChanged(h); if (h) hideBars(); }
  @Override protected void onPause() { super.onPause(); Reminder.schedule(this); web.onPause(); web.evaluateJavascript("try{window.dispatchEvent(new Event('pagehide'))}catch(e){}", null); }
  @Override protected void onResume() {
    super.onResume(); web.onResume();
    Reminder.cancel(this);
    // nova razlicica je ze prenesena: igra jo pokaze in vprasa, ne zamenja se potihem
    if (pending) new Ready(this).run();
    else if (System.currentTimeMillis() - lastCheck > CHECK_EVERY) checkUpdate();
  }
  @Override public void onBackPressed() { web.evaluateJavascript("!!(window.__back&&window.__back())", new Back(this)); }
}
