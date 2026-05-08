<?php

use Illuminate\Support\Facades\Route;
use Modules\EvidenceVault\Http\Controllers\EvidenceVaultController;

Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::apiResource('evidencevaults', EvidenceVaultController::class)->names('evidencevault');
});
