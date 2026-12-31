package com.arcanaatelier.taro;

import android.app.Activity;
import android.os.Bundle;
import android.util.Log;
import androidx.activity.EdgeToEdge;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.IntentSenderRequest;
import androidx.activity.result.contract.ActivityResultContracts;
import com.getcapacitor.BridgeActivity;
import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

public class MainActivity extends BridgeActivity {

    private static final String TAG = "StarlightTarotUpdate";

    private AppUpdateManager appUpdateManager;
    private boolean updateFlowActive = false;

    private final ActivityResultLauncher<IntentSenderRequest> updateResultLauncher =
            registerForActivityResult(
                    new ActivityResultContracts.StartIntentSenderForResult(),
                    result -> {
                        updateFlowActive = false;
                        if (result.getResultCode() != Activity.RESULT_OK) {
                            Log.w(TAG, "Play Store immediate update flow exited with code: " + result.getResultCode());
                        }
                    }
            );

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        // Permanent Google Play In-App Update (IMMEDIATE):
        // Automatically checks Google Play Store on launch, updates the app, and restarts into the new version.
        appUpdateManager = AppUpdateManagerFactory.create(this);
        checkForImmediatePlayUpdate();
    }

    @Override
    public void onResume() {
        super.onResume();
        resumeInProgressPlayUpdate();
    }

    private void checkForImmediatePlayUpdate() {
        if (appUpdateManager == null || updateFlowActive) {
            return;
        }
        appUpdateManager
                .getAppUpdateInfo()
                .addOnSuccessListener(appUpdateInfo -> {
                    int availability = appUpdateInfo.updateAvailability();
                    if ((availability == UpdateAvailability.UPDATE_AVAILABLE
                            || availability == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS)
                            && appUpdateInfo.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)) {
                        startImmediateUpdate(appUpdateInfo);
                    }
                })
                .addOnFailureListener(e ->
                        Log.d(TAG, "Play Store update check skipped (offline or non-Play install): " + e.getMessage())
                );
    }

    private void resumeInProgressPlayUpdate() {
        if (appUpdateManager == null || updateFlowActive) {
            return;
        }
        appUpdateManager
                .getAppUpdateInfo()
                .addOnSuccessListener(appUpdateInfo -> {
                    if (appUpdateInfo.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS
                            && appUpdateInfo.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)) {
                        startImmediateUpdate(appUpdateInfo);
                    }
                })
                .addOnFailureListener(e ->
                        Log.d(TAG, "Play Store resume update check skipped: " + e.getMessage())
                );
    }

    private void startImmediateUpdate(AppUpdateInfo appUpdateInfo) {
        try {
            updateFlowActive = true;
            AppUpdateOptions options = AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build();
            appUpdateManager.startUpdateFlowForResult(appUpdateInfo, updateResultLauncher, options);
        } catch (Exception e) {
            updateFlowActive = false;
            Log.w(TAG, "Failed to launch Google Play immediate update flow", e);
        }
    }
}
