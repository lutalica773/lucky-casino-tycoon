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
  static final int[] AFTER = {3, 8, 26, 72};
  static final String[][][] TEXT = {
    {{"A legendary car is near your casino!", "Open the game and catch it before it drives away."},
     {"Engines are roaring outside", "A legendary car is about to pass your casino. Will you catch it?"},
     {"You are about to miss a legendary car", "Tap it in time for extra cash and a new page in your collection."}},
    {{"Your vault is full", "Your casino has stopped earning. Come back to get the cash flowing again."},
     {"You are missing out on extra income", "8 hours of earnings are waiting. Nothing more is added until you return."},
     {"The cash is piling up", "Your vault can't hold any more. Time to collect and upgrade."}},
    {{"A big opportunity is slipping away", "Your cash could already be a new upgrade. Put it to work!"},
     {"The high rollers are asking for you", "Your casino is waiting, and so is your cash."},
     {"One upgrade could change everything", "Your earnings are ready to spend."}},
    {{"Your casino misses its boss", "The vault is full and a legendary car is on its way."},
     {"Is the casino closed?", "Your guests would love to see you back. Your cash is safe."}}
  };

  static boolean allowed(Context c) {
    NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    return m != null && m.areNotificationsEnabled();
  }
  static boolean enabled(Context c) {
    return c.getSharedPreferences("app", Context.MODE_PRIVATE).getBoolean("notify", false) && allowed(c);
  }

  // Casi obvestil: samo med 9. in 21. uro in vsaj 3 ure narazen.
  static long[] times(long now, TimeZone tz) {
    long[] out = new long[AFTER.length];
    long prev = 0;
    for (int i = 0; i < AFTER.length; i++) {
      long t = Math.max(now + AFTER[i] * HOUR, prev == 0 ? 0 : prev + 3 * HOUR);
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
    if (!enabled(c)) return;
    try {
      AlarmManager m = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      long[] t = times(System.currentTimeMillis(), TimeZone.getDefault());
      for (int i = 0; i < t.length; i++) m.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t[i], intent(c, i));
    } catch (Exception ignored) {}
  }

  static void cancel(Context c) {
    try {
      AlarmManager m = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
      for (int i = 0; i < AFTER.length; i++) m.cancel(intent(c, i));
      ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancelAll();
    } catch (Exception ignored) {}
  }

  @Override public void onReceive(Context c, Intent in) {
    int i = in.getIntExtra("i", 0);
    if (!enabled(c) || i < 0 || i >= TEXT.length) return;
    String[] t = TEXT[i][(int) (Math.random() * TEXT[i].length)];
    NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    Notification.Builder b;
    if (Build.VERSION.SDK_INT >= 26) {
      m.createNotificationChannel(new NotificationChannel(CHANNEL, "Casino news", NotificationManager.IMPORTANCE_DEFAULT));
      b = new Notification.Builder(c, CHANNEL);
    } else b = new Notification.Builder(c);
    PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
      PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    b.setSmallIcon(c.getResources().getIdentifier("ic_note", "drawable", c.getPackageName()))
      .setColor(0xFFD8203A).setContentTitle(t[0]).setContentText(t[1])
      .setStyle(new Notification.BigTextStyle().bigText(t[1])).setContentIntent(open).setAutoCancel(true);
    m.notify(1, b.build());
  }
}
