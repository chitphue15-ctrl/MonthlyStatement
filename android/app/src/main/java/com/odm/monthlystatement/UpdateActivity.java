package com.odm.monthlystatement;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;

import androidx.core.content.FileProvider;

import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Native Android Self-Updater launched via monthlystatement://update.
 * Downloads the latest signed MonthlyStatement-Android.apk with a live progress bar,
 * guides Android 8+ "Install unknown apps" permission once if needed, and automatically
 * opens Android's Package Installer to upgrade in place without losing any user data.
 */
public class UpdateActivity extends Activity {

    private static final String VERSION_URL = "https://chitphue15-ctrl.github.io/MonthlyStatement/version.json";
    private static final String DEFAULT_APK_URL = "https://chitphue15-ctrl.github.io/MonthlyStatement/downloads/MonthlyStatement-Android.apk";

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private String lang = "my";
    private String targetApkUrl = DEFAULT_APK_URL;
    private File downloadedApk = null;
    private boolean waitingForInstallPermission = false;
    private boolean isDownloading = false;

    private TextView titleView;
    private TextView verView;
    private TextView notesView;
    private TextView statusView;
    private ProgressBar progressBar;
    private Button primaryBtn;
    private Button closeBtn;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            getWindow().setStatusBarColor(Color.parseColor("#0F1C3A"));
            getWindow().setNavigationBarColor(Color.parseColor("#0F1C3A"));
        }

        Uri data = getIntent() != null ? getIntent().getData() : null;
        if (data != null) {
            String qLang = data.getQueryParameter("lang");
            if ("en".equals(qLang) || "ko".equals(qLang) || "my".equals(qLang)) {
                lang = qLang;
            }
        }

        buildUi();
        fetchMetadataAndStartDownload();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (waitingForInstallPermission && downloadedApk != null && downloadedApk.exists()) {
            waitingForInstallPermission = false;
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls()) {
                launchPackageInstaller(downloadedApk);
            } else {
                showPermissionNeededState();
            }
        }
    }

    private int dp(int v) {
        return (int) TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics());
    }

    private String t(String my, String en, String ko) {
        if ("en".equals(lang)) return en;
        if ("ko".equals(lang)) return ko;
        return my;
    }

    private void buildUi() {
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#0F1C3A"));
        int pad = dp(24);
        root.setPadding(pad, pad, pad, pad);

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(22), dp(24), dp(22), dp(22));
        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setColor(Color.WHITE);
        cardBg.setCornerRadius(dp(22));
        card.setBackground(cardBg);
        LinearLayout.LayoutParams cardLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        root.addView(card, cardLp);

        titleView = new TextView(this);
        titleView.setText(t("✨ MonthlyStatement Update", "✨ MonthlyStatement Update", "✨ MonthlyStatement 업데이트"));
        titleView.setTextColor(Color.parseColor("#0F1C3A"));
        titleView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
        titleView.setTypeface(Typeface.DEFAULT_BOLD);
        card.addView(titleView);

        verView = new TextView(this);
        verView.setText(t("ဗားရှင်းအသစ် စစ်ဆေးနေပါသည်…", "Checking latest version…", "최신 버전 확인 중…"));
        verView.setTextColor(Color.parseColor("#F9551F"));
        verView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        verView.setTypeface(Typeface.DEFAULT_BOLD);
        LinearLayout.LayoutParams verLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        verLp.topMargin = dp(6);
        card.addView(verView, verLp);

        notesView = new TextView(this);
        notesView.setTextColor(Color.parseColor("#334155"));
        notesView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        notesView.setVisibility(View.GONE);
        GradientDrawable notesBg = new GradientDrawable();
        notesBg.setColor(Color.parseColor("#F8FAFC"));
        notesBg.setCornerRadius(dp(12));
        notesBg.setStroke(dp(1), Color.parseColor("#E2E8F0"));
        notesView.setBackground(notesBg);
        notesView.setPadding(dp(12), dp(10), dp(12), dp(10));
        LinearLayout.LayoutParams notesLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        notesLp.topMargin = dp(14);
        card.addView(notesView, notesLp);

        progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progressBar.setMax(100);
        progressBar.setIndeterminate(true);
        LinearLayout.LayoutParams pbLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(10));
        pbLp.topMargin = dp(18);
        card.addView(progressBar, pbLp);

        statusView = new TextView(this);
        statusView.setText(t("Update ဖိုင် ပြင်ဆင်နေပါသည်…", "Preparing update package…", "업데이트 파일 준비 중…"));
        statusView.setTextColor(Color.parseColor("#475569"));
        statusView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        LinearLayout.LayoutParams stLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        stLp.topMargin = dp(8);
        card.addView(statusView, stLp);

        primaryBtn = new Button(this);
        primaryBtn.setAllCaps(false);
        primaryBtn.setTextColor(Color.WHITE);
        primaryBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        primaryBtn.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable btnBg = new GradientDrawable(
                GradientDrawable.Orientation.LEFT_RIGHT,
                new int[]{Color.parseColor("#F9551F"), Color.parseColor("#DB2524")});
        btnBg.setCornerRadius(dp(14));
        primaryBtn.setBackground(btnBg);
        primaryBtn.setVisibility(View.GONE);
        LinearLayout.LayoutParams pBtnLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(48));
        pBtnLp.topMargin = dp(18);
        card.addView(primaryBtn, pBtnLp);

        closeBtn = new Button(this);
        closeBtn.setAllCaps(false);
        closeBtn.setText(t("App သို့ ပြန်သွားမည်", "Back to App", "앱으로 돌아가기"));
        closeBtn.setTextColor(Color.parseColor("#0F1C3A"));
        closeBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        GradientDrawable cBg = new GradientDrawable();
        cBg.setColor(Color.parseColor("#F1F5F9"));
        cBg.setCornerRadius(dp(14));
        closeBtn.setBackground(cBg);
        closeBtn.setOnClickListener(v -> finish());
        LinearLayout.LayoutParams cBtnLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(44));
        cBtnLp.topMargin = dp(10);
        card.addView(closeBtn, cBtnLp);

        setContentView(root);
    }

    private void fetchMetadataAndStartDownload() {
        new Thread(() -> {
            String verText = "Latest Android APK";
            String noteText = "";
            String apkUrl = DEFAULT_APK_URL;
            try {
                URL url = new URL(VERSION_URL + "?t=" + System.currentTimeMillis());
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(10000);
                conn.setReadTimeout(10000);
                conn.setUseCaches(false);
                if (conn.getResponseCode() == 200) {
                    BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "UTF-8"));
                    StringBuilder sb = new StringBuilder();
                    String line;
                    while ((line = br.readLine()) != null) sb.append(line);
                    br.close();
                    JSONObject obj = new JSONObject(sb.toString());
                    String vn = obj.optString("apkVersionName", obj.optString("webVersion", ""));
                    if (!vn.isEmpty()) verText = "v" + vn + " (Android APK)";
                    String remoteApk = obj.optString("apkUrl", "");
                    if (!remoteApk.isEmpty()) apkUrl = remoteApk;
                    JSONObject notes = obj.optJSONObject("notes");
                    if (notes != null) {
                        noteText = notes.optString(lang, notes.optString("my", notes.optString("en", "")));
                    }
                }
                conn.disconnect();
            } catch (Exception ignored) {
            }

            final String fVer = verText;
            final String fNotes = noteText;
            targetApkUrl = apkUrl;

            mainHandler.post(() -> {
                verView.setText(fVer);
                if (!fNotes.isEmpty()) {
                    notesView.setText(fNotes);
                    notesView.setVisibility(View.VISIBLE);
                }
                startApkDownload();
            });
        }).start();
    }

    private void startApkDownload() {
        if (isDownloading) return;
        isDownloading = true;
        primaryBtn.setVisibility(View.GONE);
        progressBar.setIndeterminate(true);
        statusView.setText(t("Update APK ဒေါင်းလုဒ်ဆွဲနေပါသည်…", "Downloading update APK…", "업데이트 APK 다운로드 중…"));

        new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                File dir = new File(getCacheDir(), "updates");
                if (!dir.exists()) dir.mkdirs();
                File outFile = new File(dir, "MonthlyStatement-update.apk");
                if (outFile.exists()) outFile.delete();

                URL url = new URL(targetApkUrl + "?t=" + System.currentTimeMillis());
                conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(true);
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);
                conn.setUseCaches(false);
                int code = conn.getResponseCode();
                if (code != HttpURLConnection.HTTP_OK) {
                    throw new IOException("HTTP " + code);
                }
                int totalLen = conn.getContentLength();
                InputStream in = new BufferedInputStream(conn.getInputStream());
                FileOutputStream out = new FileOutputStream(outFile);
                byte[] buf = new byte[16384];
                long downloaded = 0;
                int n;
                int lastPct = -1;
                while ((n = in.read(buf)) != -1) {
                    out.write(buf, 0, n);
                    downloaded += n;
                    if (totalLen > 0) {
                        final int pct = (int) Math.min(100, (downloaded * 100L) / totalLen);
                        if (pct != lastPct) {
                            lastPct = pct;
                            final long mbDone = downloaded;
                            final int fTotal = totalLen;
                            mainHandler.post(() -> {
                                progressBar.setIndeterminate(false);
                                progressBar.setProgress(pct);
                                statusView.setText(String.format(
                                        t("ဒေါင်းလုဒ်ဆွဲနေပါသည်… %d%% (%.1f / %.1f MB)",
                                          "Downloading… %d%% (%.1f / %.1f MB)",
                                          "다운로드 중… %d%% (%.1f / %.1f MB)"),
                                        pct, mbDone / 1048576.0, fTotal / 1048576.0));
                            });
                        }
                    }
                }
                out.flush();
                out.close();
                in.close();

                if (!isValidApkFile(outFile)) {
                    throw new IOException("Invalid APK package");
                }

                downloadedApk = outFile;
                isDownloading = false;
                mainHandler.post(() -> {
                    progressBar.setIndeterminate(false);
                    progressBar.setProgress(100);
                    proceedToInstall(outFile);
                });
            } catch (Exception e) {
                isDownloading = false;
                mainHandler.post(() -> {
                    progressBar.setIndeterminate(false);
                    progressBar.setProgress(0);
                    statusView.setText(t(
                            "ဒေါင်းလုဒ် မအောင်မြင်ပါ။ အင်တာနက် စစ်ပြီး ထပ်ကြိုးစားပါ။",
                            "Download failed. Please check your internet and try again.",
                            "다운로드에 실패했습니다. 인터넷을 확인 후 다시 시도하세요."));
                    primaryBtn.setText(t("🔄 ထပ်မံကြိုးစားမည်", "🔄 Retry Download", "🔄 다시 시도"));
                    primaryBtn.setVisibility(View.VISIBLE);
                    primaryBtn.setOnClickListener(v -> startApkDownload());
                });
            } finally {
                if (conn != null) conn.disconnect();
            }
        }).start();
    }

    private boolean isValidApkFile(File f) {
        if (f == null || !f.exists() || f.length() < 100000) return false;
        try (FileInputStream fis = new FileInputStream(f)) {
            int b0 = fis.read();
            int b1 = fis.read();
            return b0 == 'P' && b1 == 'K';
        } catch (Exception e) {
            return false;
        }
    }

    private void proceedToInstall(File apkFile) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                && !getPackageManager().canRequestPackageInstalls()) {
            showPermissionNeededState();
            return;
        }
        launchPackageInstaller(apkFile);
    }

    private void showPermissionNeededState() {
        statusView.setText(t(
                "အလိုအလျောက် Install လုပ်ရန် Settings တွင် “Install unknown apps” ခွင့်ပြုချက်ကို တစ်ကြိမ်ဖွင့်ပေးပါ။",
                "Please enable “Install unknown apps” once in Settings so updates can install automatically.",
                "자동 설치를 위해 설정에서 “출처를 알 수 없는 앱 설치” 권한을 한 번 허용해 주세요."));
        primaryBtn.setText(t("⚙️ Install ခွင့်ပြုချက် ဖွင့်မည်", "⚙️ Allow App Installs", "⚙️ 설치 권한 허용"));
        primaryBtn.setVisibility(View.VISIBLE);
        primaryBtn.setOnClickListener(v -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                waitingForInstallPermission = true;
                Intent permIntent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES);
                permIntent.setData(Uri.parse("package:" + getPackageName()));
                startActivity(permIntent);
            }
        });
    }

    private void launchPackageInstaller(File apkFile) {
        try {
            statusView.setText(t(
                    "Install စတင်နေပါပြီ… “Update” ကို နှိပ်ပြီး ဆက်သုံးနိုင်ပါသည်။",
                    "Launching installer… Tap “Update” to finish installing.",
                    "설치를 시작합니다… “업데이트”를 눌러 완료하세요."));
            Uri apkUri = FileProvider.getUriForFile(
                    this, getPackageName() + ".fileprovider", apkFile);
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);

            primaryBtn.setText(t("🚀 Install ပြန်ဖွင့်မည်", "🚀 Open Installer Again", "🚀 설치 화면 다시 열기"));
            primaryBtn.setVisibility(View.VISIBLE);
            primaryBtn.setOnClickListener(v -> launchPackageInstaller(apkFile));
        } catch (Exception e) {
            statusView.setText(t(
                    "Installer ဖွင့်မရပါ။ ထပ်မံနှိပ်ကြည့်ပါ။",
                    "Could not open installer. Please tap to retry.",
                    "설치 화면을 열 수 없습니다. 다시 시도해 주세요."));
            primaryBtn.setText(t("🚀 Install ဖွင့်မည်", "🚀 Install Now", "🚀 지금 설치"));
            primaryBtn.setVisibility(View.VISIBLE);
            primaryBtn.setOnClickListener(v -> launchPackageInstaller(apkFile));
        }
    }
}
