package com.jarvis.mobile;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.Bundle;
import android.provider.MediaStore;
import android.text.InputType;
import android.view.Menu;
import android.view.MenuItem;
import android.view.View;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.app.Activity;
import android.graphics.Color;
import android.view.Gravity;

/**
 * A thin native shell around the JARVIS web app.
 *
 * Deliberately thin: all the conversation logic lives on the server and in the
 * PWA. This activity exists to give the app a real launcher icon, a persistent
 * WebView (so localStorage keeps the pairing token), microphone access, and a
 * native "cannot reach the server" screen instead of a browser error page.
 */
public class MainActivity extends Activity {

    private static final String PREFS = "jarvis";
    private static final String KEY_URL = "server_url";
    private static final String DEFAULT_URL = "http://192.168.1.33:8794/";
    private static final long CONNECTION_TIMEOUT_MS = 15000;

    private WebView web;
    private FrameLayout root;
    private ProgressBar spinner;
    private TextView errorView;
    private String serverUrl;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private boolean loadFailed;
    private final Runnable connectionTimeout = () -> {
        loadFailed = true;
        showUnreachable();
    };

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        SharedPreferences prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        PairingLink pairingLink = readPairingLink(getIntent());
        serverUrl = pairingLink == null
                ? prefs.getString(KEY_URL, DEFAULT_URL)
                : pairingLink.serverUrl;
        if (pairingLink != null) {
            prefs.edit().putString(KEY_URL, serverUrl).apply();
        }

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#0a0a12"));

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage — the pairing token
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE); // the API must never be stale

        web.setBackgroundColor(Color.parseColor("#0a0a12"));

        // Microphone: the web app calls getUserMedia / SpeechRecognition, which
        // arrives here as a PermissionRequest. Grant only audio.
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> {
                    for (String r : request.getResources()) {
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) {
                            request.grant(new String[]{r});
                            return;
                        }
                    }
                    request.deny();
                });
            }
        });

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri uri = req.getUrl();
                if ("jarvis-camera".equals(uri.getScheme()) && "scan".equals(uri.getHost())) {
                    openCamera();
                    return true;
                }
                // Keep every navigation inside the app.
                return false;
            }

            @Override
            public void onPageStarted(WebView v, String url, android.graphics.Bitmap favicon) {
                loadFailed = false;
                mainHandler.removeCallbacks(connectionTimeout);
                mainHandler.postDelayed(connectionTimeout, CONNECTION_TIMEOUT_MS);
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                mainHandler.removeCallbacks(connectionTimeout);
                if (loadFailed) return;
                spinner.setVisibility(View.GONE);
                errorView.setVisibility(View.GONE);
                web.setVisibility(View.VISIBLE);
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest req,
                                        WebResourceError err) {
                // Only the main document failing means the server is down.
                if (req.isForMainFrame()) {
                    loadFailed = true;
                    mainHandler.removeCallbacks(connectionTimeout);
                    showUnreachable();
                }
            }
        });

        spinner = new ProgressBar(this);
        spinner.setVisibility(View.VISIBLE);
        FrameLayout.LayoutParams spinParams = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT,
                FrameLayout.LayoutParams.WRAP_CONTENT);
        spinParams.gravity = Gravity.CENTER;
        spinner.setLayoutParams(spinParams);

        errorView = buildErrorView();

        root.addView(web);
        root.addView(spinner);
        root.addView(errorView);
        setContentView(root);

        askMicPermission();
        loadApp(pairingLink == null ? null : pairingLink.code);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        PairingLink pairingLink = readPairingLink(intent);
        if (pairingLink == null || web == null) return;

        serverUrl = pairingLink.serverUrl;
        getSharedPreferences(PREFS, MODE_PRIVATE)
                .edit().putString(KEY_URL, serverUrl).apply();
        web.setVisibility(View.VISIBLE);
        spinner.setVisibility(View.VISIBLE);
        errorView.setVisibility(View.GONE);
        loadApp(pairingLink.code);
    }

    private void loadApp(String pairingCode) {
        String url = serverUrl + "?android=1";
        if (pairingCode != null) {
            url += "#pair-code=" + Uri.encode(pairingCode);
        }
        web.loadUrl(url);
    }

    private PairingLink readPairingLink(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) return null;
        Uri data = intent.getData();
        if (data == null || !"jarvis".equals(data.getScheme()) || !"pair".equals(data.getHost())) {
            return null;
        }

        String code = data.getQueryParameter("code");
        String serverValue = data.getQueryParameter("server");
        if (code == null || serverValue == null) return null;
        Uri server = Uri.parse(serverValue);
        String host = server.getHost();
        int port = server.getPort();
        if (!code.matches("[A-Za-z0-9_-]{32,64}")
                || !"http".equals(server.getScheme())
                || !isPrivateIpv4(host)
                || port < 1 || port > 65535) {
            return null;
        }
        return new PairingLink(
                "http://" + host + ":" + port + "/",
                code
        );
    }

    private boolean isPrivateIpv4(String host) {
        if (host == null) return false;
        String[] parts = host.split("\\.");
        if (parts.length != 4) return false;
        int[] octets = new int[4];
        try {
            for (int i = 0; i < parts.length; i++) {
                octets[i] = Integer.parseInt(parts[i]);
                if (octets[i] < 0 || octets[i] > 255) return false;
            }
        } catch (NumberFormatException e) {
            return false;
        }
        return octets[0] == 10
                || (octets[0] == 172 && octets[1] >= 16 && octets[1] <= 31)
                || (octets[0] == 192 && octets[1] == 168);
    }

    private static class PairingLink {
        final String serverUrl;
        final String code;

        PairingLink(String serverUrl, String code) {
            this.serverUrl = serverUrl;
            this.code = code;
        }
    }

    /** The native fallback shown when the server cannot be reached. */
    private TextView buildErrorView() {
        TextView tv = new TextView(this);
        tv.setTextColor(Color.parseColor("#8b8b9a"));
        tv.setTextSize(15);
        tv.setGravity(Gravity.CENTER);
        tv.setPadding(48, 48, 48, 48);
        tv.setVisibility(View.GONE);
        tv.setOnClickListener(v -> showConnectionActions());
        tv.setText(connectionErrorMessage());
        return tv;
    }

    private void showUnreachable() {
        mainHandler.removeCallbacks(connectionTimeout);
        spinner.setVisibility(View.GONE);
        web.setVisibility(View.GONE);
        errorView.setText(connectionErrorMessage());
        errorView.setVisibility(View.VISIBLE);
    }

    private String connectionErrorMessage() {
        return "Cannot connect to JARVIS.\n\n"
                + "Keep the JARVIS desktop app open on your computer and make sure "
                + "this phone is on the same Wi-Fi network.\n\n"
                + "Tap here to retry or change the server address.\n\n"
                + serverUrl;
    }

    private void showConnectionActions() {
        new AlertDialog.Builder(this)
                .setTitle("JARVIS is unavailable")
                .setMessage("Check that JARVIS is open on your computer and both "
                        + "devices are on the same Wi-Fi network.")
                .setPositiveButton("Retry", (dialog, which) -> {
                    web.setVisibility(View.VISIBLE);
                    spinner.setVisibility(View.VISIBLE);
                    errorView.setVisibility(View.GONE);
                    loadApp(null);
                })
                .setNeutralButton("Change server address", (dialog, which) -> showUrlDialog())
                .setNegativeButton("Cancel", null)
                .show();
    }

    private void openCamera() {
        try {
            startActivity(new Intent(MediaStore.INTENT_ACTION_STILL_IMAGE_CAMERA));
        } catch (ActivityNotFoundException noCameraApp) {
            try {
                startActivity(new Intent(MediaStore.ACTION_IMAGE_CAPTURE));
            } catch (ActivityNotFoundException noCaptureApp) {
                new AlertDialog.Builder(this)
                        .setMessage("No camera app is available on this phone.")
                        .setPositiveButton("OK", null)
                        .show();
            }
        }
    }

    private void askMicPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO)
                    != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 7);
            }
        }
    }

    /** A dialog to set the server address, so the app is not hard-coded to one IP. */
    private void showUrlDialog() {
        final EditText input = new EditText(this);
        input.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
        input.setText(serverUrl);
        input.setSelectAllOnFocus(true);

        LinearLayout wrap = new LinearLayout(this);
        wrap.setPadding(48, 24, 48, 0);
        wrap.addView(input);

        new AlertDialog.Builder(this)
                .setTitle("JARVIS server address")
                .setMessage("The URL printed by ./jarvis-mobile")
                .setView(wrap)
                .setPositiveButton("Save", (d, w) -> {
                    String url = input.getText().toString().trim();
                    if (!url.startsWith("http")) url = "http://" + url;
                    if (!url.endsWith("/")) url = url + "/";
                    serverUrl = url;
                    getSharedPreferences(PREFS, MODE_PRIVATE)
                            .edit().putString(KEY_URL, url).apply();
                    web.setVisibility(View.VISIBLE);
                    spinner.setVisibility(View.VISIBLE);
                    errorView.setVisibility(View.GONE);
                    loadApp(null);
                })
                .setNegativeButton("Cancel", null)
                .show();
    }

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        menu.add(0, 1, 0, "Server address");
        menu.add(0, 2, 1, "Reload");
        return true;
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        if (item.getItemId() == 1) {
            showUrlDialog();
            return true;
        }
        if (item.getItemId() == 2) {
            web.reload();
            return true;
        }
        return super.onOptionsItemSelected(item);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
