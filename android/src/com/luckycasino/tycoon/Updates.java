package com.luckycasino.tycoon;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONObject;

// Posodobitve igre: release.json pove, katera razlicica velja (live) in katera pride ob dolocenem casu (next).
// Prenesena razlicica pocaka v datoteki in se zazene sele ob naslednjem nalaganju, nikoli med igranjem.
final class Updates {
  static final String RAW = "https://raw.githubusercontent.com/lutalica773/lucky-casino-tycoon/";
  static final String[] SOURCES = {RAW + "main/game/release.json", RAW + "refs/heads/main/game/release.json", RAW + "HEAD/game/release.json",
    "https://api.github.com/repos/lutalica773/lucky-casino-tycoon/contents/game/release.json?ref=main"};
  static final String[] PARTS = {"p1.html", "p2.js", "p3.js", "p4.html"};
  static final String VERSION = "\\d{1,4}(?:\\.\\d{1,4}){1,2}";

  static String get(String url, String accept) throws IOException {
    HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
    c.setConnectTimeout(8000); c.setReadTimeout(15000);
    c.setRequestProperty("Cache-Control", "no-cache");
    if (accept != null) c.setRequestProperty("Accept", accept);
    try {
      if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
      return MainActivity.readAll(c.getInputStream());
    } finally { c.disconnect(); }
  }

  // GitHub lahko nekaj minut vraca staro datoteko, zato velja tista z najvisjo stevilko n
  static JSONObject fetch() {
    JSONObject best = null;
    for (String s : SOURCES) {
      try {
        JSONObject q = new JSONObject(get(s, s.startsWith("https://api.") ? "application/vnd.github.raw+json" : null));
        if (best == null || q.optInt("n") > best.optInt("n")) best = q;
      } catch (Exception ignored) {}
    }
    return best;
  }

  static boolean newer(String a, String b) {
    String[] x = a.split("\\."), y = b.split("\\.");
    for (int i = 0; i < 3; i++) {
      int d = (i < x.length ? Integer.parseInt(x[i]) : 0) - (i < y.length ? Integer.parseInt(y[i]) : 0);
      if (d != 0) return d > 0;
    }
    return false;
  }

  static boolean good(JSONObject r) { return r != null && r.optString("v").matches(VERSION) && r.optString("sha").matches("[0-9a-f]{40}"); }

  // cas izida v obliki 2027-01-08T17:00:00Z (UTC); 0 = ni napovedi
  static long at(JSONObject r) {
    return r == null || !r.optString("v").matches(VERSION) ? 0 : time(r.optString("at"));
  }
  static long time(String s) {
    try {
      SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US);
      f.setTimeZone(TimeZone.getTimeZone("UTC"));
      return f.parse(s).getTime();
    } catch (Exception e) { return 0; }
  }

  // razlicica, ki v tem trenutku velja
  static JSONObject due(JSONObject all, long now) {
    if (all == null) return null;
    JSONObject live = all.optJSONObject("live"), next = all.optJSONObject("next");
    if (!good(live)) live = null;
    long t = at(next);
    return t > 0 && now >= t && good(next) && (live == null || newer(next.optString("v"), live.optString("v"))) ? next : live;
  }

  static String versionOf(String html) { return Reminder.find(html, "const VERSION='(" + VERSION + ")'"); }

  // prenese veljavno razlicico, ce je novejsa od shranjene; vrne njeno stevilko ali ""
  static synchronized String install(Context c, JSONObject rel) throws IOException {
    if (!good(rel)) return "";
    String v = rel.optString("v"), have = versionOf(MainActivity.readGame(c));
    if (!have.isEmpty() && !newer(v, have)) return "";
    StringBuilder sb = new StringBuilder();
    for (String p : PARTS) sb.append(get(RAW + rel.optString("sha") + "/game/" + p, null)); // vsi deli iz istega commita
    return store(c, sb.toString(), v) ? v : "";
  }

  static boolean newerReady(Context c, String loaded) {
    String v = versionOf(MainActivity.readGame(c));
    return !v.isEmpty() && !loaded.isEmpty() && newer(v, loaded);
  }

  static boolean store(Context c, String html, String v) throws IOException {
    if (html.length() < 5000 || !html.contains("<canvas") || !html.contains("</html>") || !v.equals(versionOf(html))) return false;
    File tmp = new File(c.getFilesDir(), "index.tmp");
    FileOutputStream o = new FileOutputStream(tmp);
    try { o.write(html.getBytes("UTF-8")); } finally { o.close(); }
    return tmp.renameTo(new File(c.getFilesDir(), "index.html"));
  }

  // Po namestitvi nove aplikacije velja vgrajena igra, razen ce je prenesena novejsa.
  static void dropOld(Context c) {
    try {
      int code = c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionCode;
      SharedPreferences p = c.getSharedPreferences("app", Context.MODE_PRIVATE);
      if (p.getInt("apk", 0) == code) return;
      File f = new File(c.getFilesDir(), "index.html");
      if (f.exists()) {
        String mine = versionOf(MainActivity.readGame(c)), built = versionOf(MainActivity.readAll(c.getAssets().open("index.html")));
        if (mine.isEmpty() || built.isEmpty() || !newer(mine, built)) f.delete();
      }
      p.edit().putInt("apk", code).apply();
    } catch (Exception ignored) {}
  }
}
