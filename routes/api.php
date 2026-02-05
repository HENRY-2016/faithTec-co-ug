<?php

use App\Http\Controllers\CameraCategoriesController;
use App\Http\Controllers\CameraServicesController;
use App\Http\Controllers\IctCategoriesController;
use App\Http\Controllers\IctServicesController;
use App\Http\Controllers\MessagesController;
use App\Http\Controllers\QuoteController;
use App\Http\Controllers\ServicesConttroller;
use App\Http\Controllers\SliderController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


// User
Route::prefix("/user")->group(function(){
    Route::get('/list', [UserController::class, 'index']);
    Route::post('/store', [UserController::class, 'store']);
    Route::post('/login', [UserController::class, 'userLogin']);
    Route::get('/show/{id}', [UserController::class, 'show']);
    Route::post('/update', [UserController::class, 'update']);
    Route::post('/delete', [UserController::class, 'destroy']);
});

// Services
Route::prefix("/services")->group(function(){
    Route::get('/list/ict', [ServicesConttroller::class, 'ictServices']);
    Route::get('/list/cameras', [ServicesConttroller::class, 'camerasServices']);
    Route::get('/list/ict/by/id/{id}', [ServicesConttroller::class, 'camerasServiceListById']);
    Route::get('/list/cameras/by/id/{id}', [ServicesConttroller::class, 'camerasServiceListById']);
});

// Cameras Services
Route::prefix("/cameras/services")->group(function(){
    Route::get('/list', [CameraServicesController::class, 'index']);
    Route::get('/admin/list', [CameraServicesController::class, 'admin']);
    Route::post('/store', [CameraServicesController::class, 'store']);
    Route::post('/update', [CameraServicesController::class, 'update']);
    Route::post('/delete', [CameraServicesController::class, 'destroy']);
});

// Cameras Categories
Route::prefix("/cameras/categories")->group(function(){
    Route::get('/list', [CameraCategoriesController::class, 'index']);
    Route::get('/admin/list', [CameraCategoriesController::class, 'admin']);
    Route::post('/store', [CameraCategoriesController::class, 'store']);
    Route::post('/update', [CameraCategoriesController::class, 'update']);
    Route::post('/delete', [CameraCategoriesController::class, 'destroy']);
});
// Slider
Route::prefix("/slider")->group(function(){
    Route::get('/list', [SliderController::class, 'index']);
    Route::get('/admin/list', [SliderController::class, 'admin']);
    Route::post('/store', [SliderController::class, 'store']);
    Route::post('/update', [SliderController::class, 'update']);
    Route::post('/delete', [SliderController::class, 'destroy']);
});


// ICT Services
Route::prefix("/ict/services")->group(function(){
    Route::get('/list', [IctServicesController::class, 'index']);
    Route::get('/admin/list', [IctServicesController::class, 'admin']);
    Route::post('/store', [IctServicesController::class, 'store']);
    Route::post('/update', [IctServicesController::class, 'update']);
    Route::post('/delete', [IctServicesController::class, 'destroy']);
});


// ICT Categories
Route::prefix("/ict/categories")->group(function(){
    Route::get('/list', [IctCategoriesController::class, 'index']);
    Route::get('/admin/list', [IctCategoriesController::class, 'admin']);
    Route::post('/store', [IctCategoriesController::class, 'store']);
    Route::post('/update', [IctCategoriesController::class, 'update']);
    Route::post('/delete', [IctCategoriesController::class, 'destroy']);
});

// Message
Route::prefix("/messages")->group(function(){
    Route::get('/list', [MessagesController::class, 'index']);
    Route::post('/store', [MessagesController::class, 'store']);
    Route::post('/update', [MessagesController::class, 'update']);
    Route::post('/delete', [MessagesController::class, 'destroy']);
});

// Quotes
Route::prefix("/quotention")->group(function(){
    Route::get('/list', [QuoteController::class, 'index']);
    Route::post('/store', [QuoteController::class, 'store']);
    Route::post('/update', [QuoteController::class, 'update']);
    Route::post('/delete', [QuoteController::class, 'destroy']);
});
