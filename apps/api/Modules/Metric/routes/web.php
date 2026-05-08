<?php

use Illuminate\Support\Facades\Route;
use Modules\Metric\Http\Controllers\MetricController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('metrics', MetricController::class)->names('metric');
});
