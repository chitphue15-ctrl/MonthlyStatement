package com.odm.monthlystatement;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

/**
 * Official Google Trusted Web Activity (TWA) LauncherActivity.
 * Verifies Digital Asset Links at https://chitphue15-ctrl.github.io/.well-known/assetlinks.json
 * and renders MonthlyStatement in true fullscreen mode with zero browser URL bar while keeping
 * native Chrome Google/Facebook OAuth sign-in and file downloads working seamlessly.
 */
public class MainActivity extends LauncherActivity {
}
