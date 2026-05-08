<?php

use Illuminate\Support\Facades\Route;
use Modules\Rfq\Http\Controllers\RfqController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('rfqs', RfqController::class)->names('rfq');
});
