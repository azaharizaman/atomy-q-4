<?php

use Illuminate\Support\Facades\Route;
use Modules\EvidenceVault\Http\Controllers\EvidenceVaultController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('evidencevaults', EvidenceVaultController::class)->names('evidencevault');
});
