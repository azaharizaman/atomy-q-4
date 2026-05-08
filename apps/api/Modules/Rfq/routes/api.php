<?php

use Illuminate\Support\Facades\Route;
use Modules\Rfq\Http\Controllers\RfqController;

Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::apiResource('rfqs', RfqController::class)->names('rfq');
});
