package com.luckycasino.tycoon;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;

public class MainActivity extends Activity {
  static final String BASE = "https://lucky-casino.local/";
  WebView web;
  String loaded = ""; // razlicica igre, ki tece
  long pausedAt;
  static final long AWAY = 5 * 60 * 1000L;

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
    Updates.dropOld(this);
    loadGame();
    new Fetcher(this).start();
  }

  void loadGame() {
    String game = readGame();
    loaded = Updates.versionOf(game);
    Reminder.played(this, loaded);
    web.loadDataWithBaseURL(BASE, game, "text/html", "utf-8", null);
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
    // igra se lahko posodobi tudi sama; aplikacija mora vedeti, katero razlicico je igralec ze videl
    @JavascriptInterface public void playing(String v) { if (v != null && v.matches(Updates.VERSION)) Reminder.played(a, v); }
    // namescena iz trgovine Play: brez oznake beta
    @JavascriptInterface public boolean store() { return fromStore(a); }
    @JavascriptInterface public void notifySettings() { a.runOnUiThread(new OpenSettings(a)); }
  }

  static boolean fromStore(android.content.Context c) {
    try { return "com.android.vending".equals(c.getPackageManager().getInstallerPackageName(c.getPackageName())); } catch (Exception e) { return false; }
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

  // Ob zagonu tiho prenese novo razlicico; uporabi se ob naslednjem nalaganju igre.
  static class Fetcher extends Thread {
    final android.content.Context c;
    Fetcher(MainActivity a) { c = a.getApplicationContext(); }
    public void run() { try { Updates.install(c, Updates.due(Updates.fetch(), System.currentTimeMillis())); } catch (Exception ignored) {} }
  }

  void toast(String t) { runOnUiThread(new Toaster(this, t)); }

  static class Toaster implements Runnable {
    final Activity a; final String t;
    Toaster(Activity a, String t) { this.a = a; this.t = t; }
    public void run() { Toast.makeText(a, t, Toast.LENGTH_LONG).show(); }
  }

  static class Back implements ValueCallback<String> {
    final MainActivity a;
    Back(MainActivity a) { this.a = a; }
    @Override public void onReceiveValue(String v) { if (!"true".equals(v)) a.moveTaskToBack(true); }
  }

  void hideBars() {
    if (android.os.Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean h) { super.onWindowFocusChanged(h); if (h) hideBars(); }
  @Override protected void onPause() { super.onPause(); pausedAt = android.os.SystemClock.elapsedRealtime(); Reminder.schedule(this); web.onPause(); web.evaluateJavascript("try{window.dispatchEvent(new Event('pagehide'))}catch(e){}", null); }
  @Override protected void onResume() {
    super.onResume(); web.onResume();
    Reminder.cancel(this);
    // Po daljsi odsotnosti se prenesena nova razlicica zazene sama; kratek skok iz igre je ne prekine.
    if (pausedAt > 0 && android.os.SystemClock.elapsedRealtime() - pausedAt > AWAY && Updates.newerReady(this, loaded)) loadGame();
    pausedAt = 0;
  }
  @Override public void onBackPressed() { web.evaluateJavascript("!!(window.__back&&window.__back())", new Back(this)); }
}
