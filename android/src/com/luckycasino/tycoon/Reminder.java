package com.luckycasino.tycoon;

import android.app.*;
import android.content.*;
import android.os.Build;
import java.util.Calendar;
import java.util.TimeZone;

// Obvestila, ko igra ni odprta. Nacrtujejo se ob izhodu in preklicejo ob vrnitvi.
public class Reminder extends BroadcastReceiver {
  static final String CHANNEL = "news";
  static final long HOUR = 3600000L;
  // ure po izhodu; po 2 urah odsotnosti legendarni avto res pride takoj, po 8 urah casino res neha sluziti, po vec kot enem dnevu res zmanjka elektrike
  static final int[] AFTER = {1, 3, 8, 26, 50, 74};
  static final String[][][] TEXT = {
    {{"Your casino is making money", "The vault is filling up. Come back and put your cash to work!"},
     {"You are missing a chance to earn more", "Your guests keep paying. Collect the cash and buy the next upgrade."},
     {"The tables are hot right now", "Your earnings are waiting in the vault. Collect them!"}},
    {{"A legendary car is near your casino!", "Open the game and catch it before it drives away."},
     {"Engines are roaring outside", "A legendary car is about to pass your casino. Will you catch it?"},
     {"You are about to miss a legendary car", "Tap it in time for extra cash and a new page in your collection."}},
    {{"Your vault is full", "Your casino has stopped earning. Come back to get the cash flowing again."},
     {"You are missing out on extra income", "8 hours of earnings are waiting. Nothing more is added until you return."},
     {"The cash is piling up", "Your vault can't hold any more. Time to collect and upgrade."}},
    {{"Your casino has lost power!", "The guests are in the dark. Come and help bring the lights back!"},
     {"The power is out!", "Nothing works without electricity. Find the fuses and a reward is yours."}},
    {{"Your rivals are not sleeping", "Collect your cash and upgrade before they catch up."},
     {"Your guests are asking where the boss is", "The vault is full. Collect it and get the casino earning again."}},
    {{"Your casino misses its boss", "The vault is full and a legendary car is on its way."},
     {"Is the casino closed?", "Your guests would love to see you back. Your cash is safe."}}
  };

  // Nova razlicica se v ozadju prenese sama; obvestilo jo napove in pove, ko je pripravljena (enkrat na razlicico).
  static final int CHECK = 100, NEWS_ID = 2, PUSH_ID = 3;
  static String find(String text, String regex) {
    java.util.regex.Matcher m = java.util.regex.Pattern.compile(regex).matcher(text);
    return m.find() ? m.group(1) : "";
  }

  static void played(Context c, String v) {
    SharedPreferences p = c.getSharedPreferences("app", Context.MODE_PRIVATE);
    String was = p.getString("played", "");
    if (!v.isEmpty() && (was.isEmpty() || Updates.newer(v, was))) p.edit().putString("played", v).apply();
  }

  // Nova razlicica, ki je igralec se ni videl: enkrat na razlicico, takoj ko je zunaj (ponoci brez zvoka).
  static boolean night(long now, TimeZone tz) { return daytime(now, tz) != now; }
  static boolean fresh(Context c, org.json.JSONObject rel, long now, TimeZone tz) {
    if (!Updates.good(rel)) return false;
    String v = rel.optString("v"), seen = c.getSharedPreferences("app", Context.MODE_PRIVATE).getString("played", "");
    if (seen.isEmpty() || !Updates.newer(v, seen)) return false;
    org.json.JSONArray t = rel.optJSONArray("t");
    String first = t == null ? "" : t.optString(0);
    if (first.length() > 160) first = first.substring(0, 160);
    return tell(c, "told", v, "Update " + v + " is here!", "Open the game to update and see what is new." + (first.isEmpty() ? "" : "\n" + first), NEWS_ID, night(now, tz));
  }

  // Poleg alarma se 15 minut (najmanj, kar dovoli Android) preveri tudi prek sistemskega opravila, ki pocaka na internet in prezivi varcevanje z baterijo.
  static final int JOB = 7;
  static void planJob(Context c, boolean on) {
    try {
      android.app.job.JobScheduler s = (android.app.job.JobScheduler) c.getSystemService(Context.JOB_SCHEDULER_SERVICE);
      if (!on) { s.cancel(JOB); return; }
      s.schedule(new android.app.job.JobInfo.Builder(JOB, new ComponentName(c, UpdateJob.class))
        .setRequiredNetworkType(android.app.job.JobInfo.NETWORK_TYPE_ANY).setPeriodic(HOUR / 4).setPersisted(true).build());
    } catch (Exception ignored) {}
  }

  // naslednje preverjanje cez eno uro, tudi ponoci; po 30 dneh odsotnosti se ustavi
  static void planCheck(Context c, long left) {
    long now = System.currentTimeMillis();
    if (now - left > 30 * 24 * HOUR) return;
    try {
      ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, now + HOUR, intent(c, CHECK));
    } catch (Exception ignored) {}
  }

  // enkratno obvestilo; key loci napoved od izida
  static synchronized boolean tell(Context c, String key, String id, String title, String text, int note, boolean quiet) {
    SharedPreferences p = c.getSharedPreferences("app", Context.MODE_PRIVATE);
    if (!enabled(c) || id.equals(p.getString(key, "")) || !post(c, note, title, text, quiet)) return false;
    p.edit().putString(key, id).apply();
    return true;
  }

  static boolean announce(Context c, org.json.JSONObject next, String have, long now) {
    long t = Updates.at(next);
    if (t <= now || have.isEmpty() || !Updates.newer(next.optString("v"), have)) return false;
    String v = next.optString("v"), when = new java.text.SimpleDateFormat("EEEE, d MMMM 'at' HH:mm", java.util.Locale.ENGLISH).format(new java.util.Date(t));
    return tell(c, "soon", v + "|" + t, "Update " + v + " is coming", "It comes out on " + when + " and installs by itself.", NEWS_ID, night(now, TimeZone.getDefault()));
  }

  // Sporocilo razvijalcev iz release.json: push = {id, title, text, until}; vsak id se pokaze enkrat in samo do casa until (UTC).
  static boolean message(Context c, org.json.JSONObject q, long now) {
    if (q == null || now >= Updates.time(q.optString("until"))) return false;
    String id = q.optString("id"), title = q.optString("title"), text = q.optString("text");
    if (id.isEmpty() || title.isEmpty() || text.isEmpty()) return false;
    return tell(c, "push", id, title.substring(0, Math.min(80, title.length())), text.substring(0, Math.min(300, text.length())), PUSH_ID, night(now, TimeZone.getDefault()));
  }

  static class Check extends Thread {
    final Context c; final Runnable end;
    Check(Context c, Runnable end) { this.c = c; this.end = end; }
    public void run() {
      try {
        long now = System.currentTimeMillis();
        org.json.JSONObject all = Updates.fetch();
        if (all != null) message(c, all.optJSONObject("push"), now);
        org.json.JSONObject rel = Updates.due(all, now);
        try { Updates.install(c, rel); } catch (Exception ignored) {} // ce prenos ne uspe, se namesti ob zagonu
        if (!fresh(c, rel, now, TimeZone.getDefault()) && all != null) announce(c, all.optJSONObject("next"), Updates.versionOf(MainActivity.readGame(c)), now);
      } catch (Exception ignored) {} finally { if (end != null) end.run(); }
    }
  }

  static class Done implements Runnable {
    final PendingResult r;
    Done(PendingResult r) { this.r = r; }
    public void run() { if (r != null) r.finish(); }
  }

  static boolean allowed(Context c) {
    NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    return m != null && m.areNotificationsEnabled();
  }
  // Od Androida 13 je dovoljenje igralceva izrecna izbira, zato zadosca, dokler jih v igri ne izklopi.
  static boolean wanted(Context c) {
    return c.getSharedPreferences("app", Context.MODE_PRIVATE).getBoolean("notify", Build.VERSION.SDK_INT >= 33 && allowed(c));
  }
  static boolean enabled(Context c) { return wanted(c) && allowed(c); }

  // Casi obvestil: samo med 9. in 21. uro in vsaj 2 uri narazen.
  static long[] times(long now, TimeZone tz) {
    long[] out = new long[AFTER.length];
    long prev = 0;
    for (int i = 0; i < AFTER.length; i++) {
      long t = Math.max(now + AFTER[i] * HOUR, prev == 0 ? 0 : prev + 2 * HOUR);
      out[i] = prev = daytime(t, tz);
    }
    return out;
  }

  static long daytime(long t, TimeZone tz) {
    Calendar k = Calendar.getInstance(tz);
    k.setTimeInMillis(t);
    int h = k.get(Calendar.HOUR_OF_DAY);
    if (h < 21 && h >= 9) return t;
    if (h >= 21) k.add(Calendar.DAY_OF_MONTH, 1);
    k.set(Calendar.HOUR_OF_DAY, 9); k.set(Calendar.MINUTE, 20); k.set(Calendar.SECOND, 0);
    return k.getTimeInMillis();
  }

  static PendingIntent intent(Context c, int i) {
    return PendingIntent.getBroadcast(c, i, new Intent(c, Reminder.class).putExtra("i", i),
      PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  static void schedule(Context c) {
    long now = System.currentTimeMillis();
    c.getSharedPreferences("app", Context.MODE_PRIVATE).edit().putLong("left", now).apply();
    plan(c, now);
  }

  // left = kdaj je igralec odsel; ze minuli casi se ob ponovnem zagonu telefona preskocijo
  static void plan(Context c, long left) {
    planCheck(c, left);
    planJob(c, true);
    if (!enabled(c)) return;
    long now = System.currentTimeMillis();
    try {
      AlarmManager m = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      long[] t = times(left, TimeZone.getDefault());
      for (int i = 0; i < t.length; i++) if (t[i] >= now) m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t[i], intent(c, i));
    } catch (Exception ignored) {}
  }

  static void cancel(Context c) {
    planJob(c, false);
    c.getSharedPreferences("app", Context.MODE_PRIVATE).edit().remove("left").apply();
    try {
      AlarmManager m = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      for (int i = 0; i < AFTER.length; i++) m.cancel(intent(c, i));
      m.cancel(intent(c, CHECK));
      ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancelAll();
    } catch (Exception ignored) {}
  }

  @Override public void onReceive(Context c, Intent in) {
    if (in.getAction() != null) { // telefon je bil znova zagnan ali aplikacija posodobljena
      long left = c.getSharedPreferences("app", Context.MODE_PRIVATE).getLong("left", 0);
      if (left > 0) plan(c, left);
      return;
    }
    int i = in.getIntExtra("i", 0);
    if (i != CHECK) { if (enabled(c)) show(c, i); return; }
    long left = c.getSharedPreferences("app", Context.MODE_PRIVATE).getLong("left", 0);
    if (left == 0) return; // igra je odprta in preverja sama
    planCheck(c, left);
    new Check(c.getApplicationContext(), new Done(goAsync())).start();
  }

  static boolean show(Context c, int i) {
    if (!allowed(c) || i < 0 || i >= TEXT.length) return false;
    String[] t = TEXT[i][(int) (Math.random() * TEXT[i].length)];
    return post(c, 1, t[0], t[1], false);
  }

  static boolean post(Context c, int id, String title, String text, boolean quiet) {
    if (!allowed(c)) return false;
    NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    Notification.Builder b;
    if (Build.VERSION.SDK_INT >= 26) {
      m.createNotificationChannel(new NotificationChannel(CHANNEL, "Casino news", NotificationManager.IMPORTANCE_DEFAULT));
      if (m.getNotificationChannel(CHANNEL).getImportance() == NotificationManager.IMPORTANCE_NONE) return false;
      if (quiet) m.createNotificationChannel(new NotificationChannel("quiet", "Casino news at night", NotificationManager.IMPORTANCE_LOW));
      b = new Notification.Builder(c, quiet ? "quiet" : CHANNEL);
    } else b = new Notification.Builder(c).setPriority(quiet ? Notification.PRIORITY_LOW : Notification.PRIORITY_DEFAULT);
    PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
      PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    b.setSmallIcon(c.getResources().getIdentifier("ic_note", "drawable", c.getPackageName()))
      .setColor(0xFFD8203A).setContentTitle(title).setContentText(text)
      .setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(open).setAutoCancel(true);
    m.notify(id, b.build());
    return true;
  }
}
