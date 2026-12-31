package com.odm.monthlystatement;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;

import androidx.appcompat.app.AppCompatActivity;
import androidx.browser.customtabs.CustomTabColorSchemeParams;
import androidx.browser.customtabs.CustomTabsClient;
import androidx.browser.customtabs.CustomTabsIntent;
import androidx.core.splashscreen.SplashScreen;

import java.util.Arrays;
import java.util.List;

/**
 * Launches MonthlyStatement inside an Android Chrome Custom Tab themed in Clean Modern Fintech Navy.
 * Using Chrome Custom Tabs ensures Google (Gmail) and Facebook OAuth sign-in, session persistence,
 * and A4 PDF/JPEG downloads work natively without WebView popup restrictions.
 */
public class MainActivity extends AppCompatActivity {

    private static final String APP_URL = "https://chitphue15-ctrl.github.io/MonthlyStatement/";
    private static final List<String> PREFERRED_BROWSERS = Arrays.asList(
            "com.android.chrome",
            "com.chrome.beta",
            "com.chrome.dev",
            "com.sec.android.app.sbrowser",
            "com.microsoft.emmx",
            "org.mozilla.firefox"
    );

    private boolean customTabLaunched = false;
    private boolean hasLeftActivity = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);

        if (savedInstanceState != null) {
            customTabLaunched = savedInstanceState.getBoolean("customTabLaunched", false);
        }

        if (!customTabLaunched) {
            launchAppInCustomTab();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        outState.putBoolean("customTabLaunched", customTabLaunched);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (customTabLaunched) {
            hasLeftActivity = true;
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (customTabLaunched && hasLeftActivity) {
            finish();
        }
    }

    private void launchAppInCustomTab() {
        customTabLaunched = true;
        Uri uri = Uri.parse(APP_URL);

        CustomTabColorSchemeParams lightColors = new CustomTabColorSchemeParams.Builder()
                .setToolbarColor(Color.parseColor("#0F2942"))
                .setNavigationBarColor(Color.parseColor("#F4F6FA"))
                .build();

        CustomTabColorSchemeParams darkColors = new CustomTabColorSchemeParams.Builder()
                .setToolbarColor(Color.parseColor("#0B1120"))
                .setNavigationBarColor(Color.parseColor("#0B1120"))
                .build();

        CustomTabsIntent customTabsIntent = new CustomTabsIntent.Builder()
                .setColorScheme(CustomTabsIntent.COLOR_SCHEME_SYSTEM)
                .setDefaultColorSchemeParams(lightColors)
                .setColorSchemeParams(CustomTabsIntent.COLOR_SCHEME_DARK, darkColors)
                .setUrlBarHidingEnabled(true)
                .setShowTitle(true)
                .setShareState(CustomTabsIntent.SHARE_STATE_OFF)
                .build();

        String browserPackage = CustomTabsClient.getPackageName(this, PREFERRED_BROWSERS, false);
        if (browserPackage != null) {
            customTabsIntent.intent.setPackage(browserPackage);
        }

        try {
            customTabsIntent.launchUrl(this, uri);
        } catch (ActivityNotFoundException e) {
            Intent fallback = new Intent(Intent.ACTION_VIEW, uri);
            startActivity(fallback);
        }
    }
}
