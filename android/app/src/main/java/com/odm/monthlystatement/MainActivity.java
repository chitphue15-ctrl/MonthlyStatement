package com.odm.monthlystatement;

import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

/**
 * Official Google Trusted Web Activity (TWA) LauncherActivity.
 * Verifies Digital Asset Links at https://chitphue15-ctrl.github.io/.well-known/assetlinks.json
 * and renders MonthlyStatement in true fullscreen mode with zero browser URL bar while passing
 * the installed APK versionCode (?apk_vc=) so the web app can trigger seamless in-app APK updates
 * via monthlystatement://update -> UpdateActivity.
 */
public class MainActivity extends LauncherActivity {

    @Override
    protected Uri getLaunchingUrl() {
        Uri base = super.getLaunchingUrl();
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            long vc = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                    ? pi.getLongVersionCode()
                    : pi.versionCode;
            if (base != null && vc > 0) {
                return base.buildUpon()
                        .appendQueryParameter("apk_vc", String.valueOf(vc))
                        .build();
            }
        } catch (Exception ignored) {
        }
        return base;
    }
}
