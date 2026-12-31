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
  // ure po izhodu; po 2 urah odsotnosti legendarni avto res pride takoj, po 8 urah casino res neha sluziti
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
    {{"A big opportunity is slipping away", "Your cash could already be a new upgrade. Put it to work!"},
     {"The high rollers are asking for you", "Your casino is waiting, and so is your cash."},
     {"One upgrade could change everything", "Your earnings are ready to spend."}},
    {{"Your rivals are not sleeping", "Collect your cash and upgrade before they catch up."},
     {"Your guests are asking where the boss is", "The vault is full. Collect it and get the casino earning again."}},
    {{"Your casino misses its boss", "The vault is full and a legendary car is on its way."},
     {"Is the casino closed?", "Your guests would love to see you back. Your cash is safe."}}
  };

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
      Calendar k = Calendar.getInstance(tz);
      k.setTimeInMillis(t);
      int h = k.get(Calendar.HOUR_OF_DAY);
      if (h >= 21 || h < 9) {
        if (h >= 21) k.add(Calendar.DAY_OF_MONTH, 1);
        k.set(Calendar.HOUR_OF_DAY, 9); k.set(Calendar.MINUTE, 20); k.set(Calendar.SECOND, 0);
        t = k.getTimeInMillis();
      }
      out[i] = prev = t;
    }
    return out;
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
    if (!enabled(c)) return;
    long now = System.currentTimeMillis();
    try {
      AlarmManager m = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      long[] t = times(left, TimeZone.getDefault());
      for (int i = 0; i < t.length; i++) if (t[i] >= now) m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t[i], intent(c, i));
    } catch (Exception ignored) {}
  }

  static void cancel(Context c) {
    c.getSharedPreferences("app", Context.MODE_PRIVATE).edit().remove("left").apply();
    try {
      AlarmManager m = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      for (int i = 0; i < AFTER.length; i++) m.cancel(intent(c, i));
      ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancelAll();
    } catch (Exception ignored) {}
  }

  @Override public void onReceive(Context c, Intent in) {
    if (in.getAction() != null) { // telefon je bil znova zagnan ali aplikacija posodobljena
      long left = c.getSharedPreferences("app", Context.MODE_PRIVATE).getLong("left", 0);
      if (left > 0) plan(c, left);
      return;
    }
    if (enabled(c)) show(c, in.getIntExtra("i", 0));
  }

  static boolean show(Context c, int i) {
    if (!allowed(c) || i < 0 || i >= TEXT.length) return false;
    String[] t = TEXT[i][(int) (Math.random() * TEXT[i].length)];
    NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    Notification.Builder b;
    if (Build.VERSION.SDK_INT >= 26) {
      m.createNotificationChannel(new NotificationChannel(CHANNEL, "Casino news", NotificationManager.IMPORTANCE_DEFAULT));
      if (m.getNotificationChannel(CHANNEL).getImportance() == NotificationManager.IMPORTANCE_NONE) return false;
      b = new Notification.Builder(c, CHANNEL);
    } else b = new Notification.Builder(c);
    PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
      PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    b.setSmallIcon(c.getResources().getIdentifier("ic_note", "drawable", c.getPackageName()))
      .setColor(0xFFD8203A).setContentTitle(t[0]).setContentText(t[1])
      .setStyle(new Notification.BigTextStyle().bigText(t[1])).setContentIntent(open).setAutoCancel(true);
    m.notify(1, b.build());
    return true;
  }
}
