package com.luckycasino.tycoon;

import android.app.job.*;
import android.content.Context;

// Preverjanje posodobitev v ozadju, ko igra ni odprta.
public class UpdateJob extends JobService {
  @Override public boolean onStartJob(JobParameters p) {
    long left = getSharedPreferences("app", Context.MODE_PRIVATE).getLong("left", 0);
    if (left == 0) return false; // igra je odprta in preverja sama
    if (System.currentTimeMillis() - left > 30 * 24 * Reminder.HOUR) { Reminder.planJob(this, false); return false; }
    new Reminder.Check(getApplicationContext(), new End(this, p)).start();
    return true;
  }
  @Override public boolean onStopJob(JobParameters p) { return true; }

  static class End implements Runnable {
    final JobService s; final JobParameters p;
    End(JobService s, JobParameters p) { this.s = s; this.p = p; }
    public void run() { s.jobFinished(p, false); }
  }
}
