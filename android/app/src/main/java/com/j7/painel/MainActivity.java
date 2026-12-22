package com.j7.painel;

import android.app.Activity;
import android.app.DownloadManager;
import android.content.Context;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.webkit.DownloadListener;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        webView = (WebView) findViewById(R.id.webview);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(
                    String url,
                    String userAgent,
                    String contentDisposition,
                    String mimeType,
                    long contentLength) {
                try {
                    Uri uri = Uri.parse(url);
                    String name = uri.getLastPathSegment();
                    if (name == null || name.indexOf('.') < 0) {
                        name = "J7-Pack.zip";
                    }
                    copyAssetToDownloads("downloads/" + name, name);
                } catch (Exception ignored) {
                    Toast.makeText(MainActivity.this,
                            "Nao foi possivel salvar o ZIP.",
                            Toast.LENGTH_SHORT).show();
                }
            }
        });

        webView.loadUrl("file:///android_asset/painel-j7-completo.html");
    }

    private void copyAssetToDownloads(String assetPath, String fileName) {
        File directory = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
        if (directory == null) {
            Toast.makeText(this, "Armazenamento indisponivel.", Toast.LENGTH_SHORT).show();
            return;
        }
        if (!directory.exists() && !directory.mkdirs()) {
            Toast.makeText(this, "Nao foi possivel criar a pasta.", Toast.LENGTH_SHORT).show();
            return;
        }
        File destination = new File(directory, fileName);
        try (
                InputStream input = getAssets().open(assetPath);
                OutputStream output = new FileOutputStream(destination)
        ) {
            byte[] buffer = new byte[8192];
            int length;
            while ((length = input.read(buffer)) != -1) {
                output.write(buffer, 0, length);
            }
            Toast.makeText(
                    this,
                    "ZIP salvo em Arquivos do app > J7 Painel.",
                    Toast.LENGTH_LONG).show();
        } catch (Exception exception) {
            Toast.makeText(this, "Erro ao salvar o ZIP.", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
