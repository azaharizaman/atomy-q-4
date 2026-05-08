<?php

use Illuminate\Support\Facades\Route;
use Modules\Metric\Http\Controllers\MetricController;

Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::apiResource('metrics', MetricController::class)->names('metric');
});
